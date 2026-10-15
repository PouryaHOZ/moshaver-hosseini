# ============================================================================
# Multi-stage Dockerfile for Next.js 16 (moshaver-hosseini)
# Produces a minimal runtime image (~200MB) using Next.js standalone output.
# ============================================================================

# ─── Stage 1: deps ─────────────────────────────────────────────────────────
# Install all dependencies (including devDeps needed for the build step).
# pnpm is used (matches the pnpm-lock.yaml in this repo).
FROM node:24-alpine AS deps

# Install pnpm v10 (matches Netlify's CI version for lockfile compat)
RUN corepack enable && corepack prepare pnpm@10.30.3 --activate

WORKDIR /app

# Configure npm/pnpm to use an Iranian-accessible mirror with extended timeouts.
# registry.npmjs.org times out from inside Docker in Iran (ETIMEDOUT/ERR_SOCKET_TIMEOUT).
# Options (uncomment the one that works from your location):
#   - Chabokan mirror: https://mirror2.chabokan.net/npm/  (fast from Chabokan/Iran)
#   - Chinese mirror:  https://registry.npmmirror.com/      (generally accessible from Iran)
#   - Default:         https://registry.npmjs.org/           (may timeout in Iran)
RUN pnpm config set registry https://registry.npmmirror.com/ \
    && pnpm config set network-timeout 120000 \
    && pnpm config set fetch-retries 5 \
    && pnpm config set fetch-retry-mintimeout 20000 \
    && pnpm config set fetch-retry-maxtimeout 120000

# Copy only lockfile + workspace config + package.json first (better layer cache)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Install with frozen lockfile (CI-safe; fails fast if lockfile is stale)
# --network-timeout 120000 = 2 minutes per package download (handles slow Iran connections)
RUN pnpm install --frozen-lockfile --network-timeout 120000

# ─── Stage 2: builder ──────────────────────────────────────────────────────
# Build the Next.js project (produces .next/standalone + .next/static)
FROM node:24-alpine AS builder

RUN corepack enable && corepack prepare pnpm@10.30.3 --activate

WORKDIR /app

# Copy installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy the rest of the project source
COPY . .

# Environment variables for the build (override at runtime as needed)
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build the project — produces .next/standalone (self-contained server)
RUN pnpm build

# ─── Stage 3: runner ────────────────────────────────────────────────────────
# Minimal runtime image with only the standalone server + static assets
FROM node:24-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Run as non-root user for security (node:alpine ships with a `node` user)
USER node

# Copy the standalone server (contains its own minimal node_modules)
COPY --from=builder --chown=node:node /app/.next/standalone ./
# Copy static assets (not bundled in standalone by default)
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
# Copy public folder (images, icons, fonts, etc.)
COPY --from=builder --chown=node:node /app/public ./public

# Expose the port the standalone server listens on
EXPOSE 3000

# Healthcheck: hit the homepage every 30s
HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://localhost:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Start the standalone Next.js server (no `next start` needed — it's a plain node server)
CMD ["node", "server.js"]
