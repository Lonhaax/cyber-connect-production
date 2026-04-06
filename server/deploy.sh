#!/usr/bin/env bash
# ============================================================
# deploy.sh — Deploy / update CyberConnect on the server
# Run from your LOCAL machine:
#   bash server/deploy.sh
# Or on the server directly after git pull.
# ============================================================
set -euo pipefail

APP_DIR="/var/www/cyber-connect"
APP_NAME="cyber-connect"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Deploying CyberConnect..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd "$APP_DIR"

# ── Pull latest code ────────────────────────────────────────
echo "[1/6] Pulling latest code..."
git pull origin main

# ── Install deps (production only) ─────────────────────────
echo "[2/6] Installing dependencies..."
npm ci --omit=dev

# ── Generate Prisma client ──────────────────────────────────
echo "[3/6] Generating Prisma client..."
npx prisma generate

# ── Run DB migrations ───────────────────────────────────────
echo "[4/6] Running database migrations..."
npx prisma migrate deploy

# ── Build Next.js ───────────────────────────────────────────
echo "[5/6] Building Next.js..."
npm run build

# ── Restart with PM2 ────────────────────────────────────────
echo "[6/6] Restarting PM2 process..."
if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
  pm2 reload "$APP_NAME" --update-env
else
  pm2 start ecosystem.config.js
  pm2 save
fi

# ── Nginx reload ─────────────────────────────────────────────
echo "Reloading Nginx..."
sudo nginx -t && sudo systemctl reload nginx

echo ""
echo "  ✓ Deploy complete → https://cyber-connect.uk"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
