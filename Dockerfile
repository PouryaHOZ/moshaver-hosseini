# ============================================================================
# Multi-stage Dockerfile for Next.js 16 (moshaver-hosseini)
# Uses npm (pre-installed in node image) instead of pnpm to avoid downloading
# pnpm from a registry (which times out from Iran's Docker network).
# Uses Chabokan's own npm mirror (mirror2.chabokan.net) which is accessible
# from inside Docker on Chabokan's infrastructure.
# ============================================================================

# ─── Stage 1: deps ─────────────────────────────────────────────────────────
FROM node:24-alpine AS deps

WORKDIR /app

# Configure npm to use Chabokan's mirror with extended timeouts.
# Chabokan mirror is accessible from inside Docker on Chabokan's network.
# Alternative mirrors (if this one doesn't work):
#   https://registry.npmmirror.com/      — Chinese mirror
#   https://registry.npmjs.org/          — Default (may timeout in Iran)
RUN npm config set registry https://mirror2.chabokan.net/npm/ \
    && npm config set network-timeout 120000 \
    && npm config set fetch-retries 5 \
    && npm config set fetch-retry-mintimeout 20000 \
    && npm config set fetch-retry-maxtimeout 120000

# Copy lockfile + package.json (use package-lock.json for npm ci)
COPY package-lock.json package.json ./

# Install with npm ci (faster than npm install, uses package-lock.json)
RUN npm ci --network-timeout 120000

# ─── Stage 2: builder ──────────────────────────────────────────────────────
FROM node:24-alpine AS builder

WORKDIR /app

# Configure npm mirror (same as stage 1)
RUN npm config set registry https://mirror2.chabokan.net/npm/ \
    && npm config set network-timeout 120000

# Copy installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy the rest of the project source
COPY . .

# Environment variables for the build
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build the project using npm (not pnpm) — npm is pre-installed, no download needed
RUN npm run build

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
