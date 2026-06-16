# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# Build stage: install the pnpm workspace and build the site + API.
# Must be a glibc (Debian) image: pnpm-workspace.yaml strips every native
# binary except linux-x64-gnu, so Alpine/musl would have no usable binaries.
# ---------------------------------------------------------------------------
FROM node:24-bookworm-slim AS build

# pnpm 10 (lockfile is v9.0; repo is built with pnpm 10 on Replit)
RUN npm install -g pnpm@10

WORKDIR /app

# Copy the whole workspace (node_modules / dist excluded via .dockerignore)
COPY . .

# Install with the committed lockfile, then build both artifacts.
# NODE_ENV=production also keeps Vite from loading the Replit dev-only plugins.
ENV NODE_ENV=production
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @workspace/tradeledger-site build
RUN pnpm --filter @workspace/api-server build

# ---------------------------------------------------------------------------
# Runtime stage: Node (to run the Express bundle) + the Caddy binary.
# Caddy fronts the static site and reverse-proxies /api/* to Express.
# ---------------------------------------------------------------------------
FROM node:24-bookworm-slim AS runtime

# Grab the static Caddy binary from the official image (no apt repos needed).
COPY --from=caddy:2 /usr/bin/caddy /usr/bin/caddy

WORKDIR /app

# Internal port the Express server listens on; Caddy proxies to it.
ENV NODE_ENV=production \
    API_PORT=8080

# Built static site -> served by Caddy
COPY --from=build /app/artifacts/tradeledger-site/dist/public /srv
# Self-contained esbuild bundle of the Express API (incl. pino transports)
COPY --from=build /app/artifacts/api-server/dist /app/api

COPY Caddyfile /etc/caddy/Caddyfile
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Railway provides $PORT at runtime; Caddy binds it.
CMD ["docker-entrypoint.sh"]
