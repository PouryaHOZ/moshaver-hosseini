# ============================================================================
# Multi-stage Dockerfile for Next.js 16 (moshaver-hosseini)
# Produces a minimal runtime image using Next.js standalone output.
# ============================================================================

# ─── Stage 1: deps ─────────────────────────────────────────────────────────
FROM node:24-alpine AS deps

WORKDIR /app

# Install pnpm v10 via npm (uses the mirror registry, unlike corepack which
# hardcodes registry.npmjs.org and times out from Iran).
# Mirror options (uncomment one):
#   https://registry.npmmirror.com/      — Chinese mirror (accessible from Iran)
#   https://mirror2.chabokan.net/npm/    — Chabokan mirror (fastest from Chabokan)
RUN npm install -g pnpm@10.30.3 --registry=https://registry.npmmirror.com/

# Configure pnpm to use the mirror with extended timeouts for Iran network
RUN pnpm config set registry https://registry.npmmirror.com/ \
    && pnpm config set network-timeout 120000 \
    && pnpm config set fetch-retries 5 \
    && pnpm config set fetch-retry-mintimeout 20000 \
    && pnpm config set fetch-retry-maxtimeout 120000

# Copy lockfile + workspace config + package.json first (better layer cache)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Install with frozen lockfile + extended timeout
RUN pnpm install --frozen-lockfile --network-timeout 120000

# ─── Stage 2: builder ──────────────────────────────────────────────────────
FROM node:24-alpine AS builder

WORKDIR /app

# Install pnpm via npm (same mirror approach as stage 1)
RUN npm install -g pnpm@10.30.3 --registry=https://registry.npmmirror.com/

# Copy installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy the rest of the project source
COPY . .

# Environment variables for the build
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build the project — produces .next/standalone (self-contained server)
RUN pnpm build

# ─── Stage 3: runner ────────────────────────────────────────────────────────
FROM node:24-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Run as non-root user for security
USER node

# Copy the standalone server (contains its own minimal node_modules)
COPY --from=builder --chown=node:node /app/.next/standalone ./
# Copy static assets (not bundled in standalone by default)
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
# Copy public folder (images, icons, fonts, llms.txt, ai-catalog.json, etc.)
COPY --from=builder --chown=node:node /app/public ./public

# Expose the port
EXPOSE 3000

# Healthcheck
HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://localhost:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Start the standalone Next.js server
CMD ["node", "server.js"]
