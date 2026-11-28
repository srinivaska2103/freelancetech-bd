# Production Deployment Guide: Ubuntu 24.04 LTS (PM2 + Nginx + PostgreSQL)

This guide walks you through deploying the **VEXA TECH Business Management System** on an **Ubuntu 24.04 LTS VPS** with high availability, SSL termination, and automated process management.

---

## 1. System Preparation & Dependencies

Update your system packages and install prerequisites:
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl wget git build-essential ufw nginx
```

Install **Node.js 20 LTS** via NodeSource:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

---

## 2. PostgreSQL Database Setup

Install PostgreSQL:
```bash
sudo apt install -y postgresql postgresql-contrib
sudo systemctl enable postgresql
sudo systemctl start postgresql
```

Create production database and user:
```bash
sudo -u postgres psql
```
Inside the PostgreSQL shell:
```sql
CREATE DATABASE vexa_tech_db;
CREATE USER vexa_user WITH ENCRYPTED PASSWORD 'YourStrongProductionPasswordHere';
GRANT ALL PRIVILEGES ON DATABASE vexa_tech_db TO vexa_user;
ALTER DATABASE vexa_tech_db OWNER TO vexa_user;
\q
```

---

## 3. Clone & Configure Application

Deploy the code to `/var/www/vexa-tech`:
```bash
sudo mkdir -p /var/www/vexa-tech
sudo chown -R $USER:$USER /var/www/vexa-tech
cd /var/www/vexa-tech

# Clone or copy your backend directory
cp -r /path/to/startup/backend ./

cd backend
npm install --production
```

Create `.env` file from `.env.example`:
```bash
cp .env.example .env
nano .env
```
Ensure the following variables are configured for production:
- `NODE_ENV=production`
- `PORT=5000`
- `DATABASE_URL="postgresql://vexa_user:YourStrongProductionPasswordHere@localhost:5432/vexa_tech_db?schema=public"`
- `JWT_ACCESS_SECRET` (generate using `openssl rand -base64 64`)
- `JWT_REFRESH_SECRET` (generate using `openssl rand -base64 64`)
- `CORS_ORIGIN=https://app.vexatech.com`
- Configure valid SMTP credentials.

---

## 4. Run Migrations & Bootstrap CEO

```bash
# Generate Prisma Client and apply migrations
npx prisma migrate deploy
npx prisma generate

# Seed initial CEO account
npm run seed:ceo
```

---

## 5. Process Management with PM2

Start the application in cluster mode with automatic restart policies:
```bash
# Start cluster
pm2 start ecosystem.config.cjs --env production

# Save PM2 process list to persist across reboots
pm2 save

# Setup PM2 startup script on system boot
pm2 startup systemd
```

---

## 6. Nginx Reverse Proxy Configuration

Create Nginx site configuration:
```bash
sudo nano /etc/nginx/sites-available/vexatech.conf
```

Paste the following configuration:
```nginx
server {
    listen 80;
    server_name api.vexatech.com;

    # Maximum file upload size for documents and receipts
    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Serve static uploads with caching headers
    location /uploads/ {
        alias /var/www/vexa-tech/backend/uploads/;
        access_log off;
        expires 30d;
    }
}
```

Enable site configuration:
```bash
sudo ln -s /etc/nginx/sites-available/vexatech.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 7. SSL Certificate with Let's Encrypt

Install Certbot and enable HTTPS:
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d api.vexatech.com
```

---

## 8. Firewall Configuration (UFW)

Secure the server:
```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

---

## 9. Verification & Maintenance

Verify API health:
```bash
curl https://api.vexatech.com/api/v1/health
```

Useful ongoing commands:
```bash
# Monitor logs in real-time
pm2 logs vexa-tech-backend

# Zero-downtime deployment update
git pull
npm install --production
npx prisma migrate deploy
pm2 reload vexa-tech-backend
```

