#!/usr/bin/env bash
# ============================================================
# setup.sh — Ubuntu 24.04 initial server hardening
# Run once as root after first SSH login:
#   sudo bash setup.sh
# ============================================================
set -euo pipefail

DEPLOY_USER="deploy"
APP_DIR="/var/www/cyber-connect"
DOMAIN="cyber-connect.uk"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  CyberConnect — Ubuntu 24.04 Setup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ── 1. System updates ──────────────────────────────────────
echo "[1/10] Updating system packages..."
apt-get update -q && apt-get upgrade -y -q
apt-get install -y -q \
  curl git unzip ufw fail2ban \
  nginx certbot python3-certbot-nginx \
  postgresql postgresql-contrib

# ── 2. Unattended security upgrades ────────────────────────
echo "[2/10] Enabling unattended security upgrades..."
apt-get install -y -q unattended-upgrades
dpkg-reconfigure --priority=low unattended-upgrades

# ── 3. Create deploy user (no root) ────────────────────────
echo "[3/10] Creating deploy user..."
if ! id "$DEPLOY_USER" &>/dev/null; then
  adduser --disabled-password --gecos "" "$DEPLOY_USER"
  usermod -aG sudo "$DEPLOY_USER"
fi

# ── 4. SSH hardening ────────────────────────────────────────
echo "[4/10] Hardening SSH..."
sed -i 's/#PermitRootLogin yes/PermitRootLogin no/'          /etc/ssh/sshd_config
sed -i 's/PermitRootLogin yes/PermitRootLogin no/'            /etc/ssh/sshd_config
sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config
sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/'  /etc/ssh/sshd_config
sed -i 's/X11Forwarding yes/X11Forwarding no/'                /etc/ssh/sshd_config
# Limit SSH to deploy user only
echo "AllowUsers $DEPLOY_USER" >> /etc/ssh/sshd_config
systemctl reload sshd
echo "  ⚠  IMPORTANT: Copy your SSH public key to /home/$DEPLOY_USER/.ssh/authorized_keys before logging out!"

# ── 5. UFW Firewall ─────────────────────────────────────────
echo "[5/10] Configuring UFW firewall..."
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp    comment 'SSH'
ufw allow 80/tcp    comment 'HTTP'
ufw allow 443/tcp   comment 'HTTPS'
ufw --force enable
ufw status verbose

# ── 6. Fail2ban for SSH brute-force protection ──────────────
echo "[6/10] Configuring Fail2ban..."
cat > /etc/fail2ban/jail.local <<'EOF'
[DEFAULT]
bantime  = 1h
findtime = 10m
maxretry = 5

[sshd]
enabled  = true
port     = ssh
logpath  = %(sshd_log)s
backend  = %(syslog_backend)s

[nginx-req-limit]
enabled  = true
filter   = nginx-req-limit
logpath  = /var/log/nginx/cyberconnect.error.log
maxretry = 10
EOF
systemctl enable fail2ban && systemctl restart fail2ban

# ── 7. Node.js (via NodeSource) ─────────────────────────────
echo "[7/10] Installing Node.js 22..."
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
npm install -g pm2

# ── 8. PostgreSQL setup ─────────────────────────────────────
echo "[8/10] Setting up PostgreSQL..."
DB_PASS=$(openssl rand -base64 32)
sudo -u postgres psql <<SQL
CREATE USER cyberconnect WITH PASSWORD '$DB_PASS';
CREATE DATABASE cyberconnect OWNER cyberconnect;
GRANT ALL PRIVILEGES ON DATABASE cyberconnect TO cyberconnect;
SQL
# PostgreSQL: listen on loopback only (default on Ubuntu — verify)
grep -q "^listen_addresses" /etc/postgresql/*/main/postgresql.conf \
  && sed -i "s/^listen_addresses.*/listen_addresses = 'localhost'/" /etc/postgresql/*/main/postgresql.conf \
  || echo "listen_addresses = 'localhost'" >> /etc/postgresql/*/main/postgresql.conf
systemctl restart postgresql

echo ""
echo "  !! SAVE THIS — database password (add to .env):"
echo "  DATABASE_URL=postgresql://cyberconnect:${DB_PASS}@localhost:5432/cyberconnect"
echo ""

# ── 9. App directory ─────────────────────────────────────────
echo "[9/10] Creating app directory..."
mkdir -p "$APP_DIR"
chown "$DEPLOY_USER":"$DEPLOY_USER" "$APP_DIR"

# ── 10. Nginx + SSL ──────────────────────────────────────────
echo "[10/10] Configuring Nginx..."
mkdir -p /var/www/certbot
cp /dev/stdin /etc/nginx/sites-available/cyber-connect <<'NGINXEOF'
# Temporary HTTP-only block for certbot ACME challenge
server {
    listen 80;
    server_name cyber-connect.uk www.cyber-connect.uk;
    location /.well-known/acme-challenge/ { root /var/www/certbot; }
    location / { return 301 https://cyber-connect.uk$request_uri; }
}
NGINXEOF
ln -sf /etc/nginx/sites-available/cyber-connect /etc/nginx/sites-enabled/cyber-connect
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx

# Obtain SSL certificate
certbot certonly --nginx -d "$DOMAIN" -d "www.$DOMAIN" --non-interactive --agree-tos \
  --email "admin@${DOMAIN}" --redirect

# Install full nginx config
# (after running this script, copy server/nginx.conf to /etc/nginx/sites-available/cyber-connect)
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Setup complete."
echo ""
echo "  Next steps:"
echo "  1. Copy your SSH public key to /home/$DEPLOY_USER/.ssh/authorized_keys"
echo "  2. scp server/nginx.conf root@$DOMAIN:/etc/nginx/sites-available/cyber-connect"
echo "  3. nginx -t && systemctl reload nginx"
echo "  4. Run deploy.sh to deploy the app"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
