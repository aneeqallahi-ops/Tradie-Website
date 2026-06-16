#!/bin/sh
set -e

# Start the Express API in the background on the internal port, then hand the
# foreground (PID 1) to Caddy, which binds Railway's $PORT and proxies /api/*.
PORT="$API_PORT" node --enable-source-maps /app/api/index.mjs &

exec caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
