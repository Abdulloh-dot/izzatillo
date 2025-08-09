# 🚀 Deployment Guide - Investitsiya Platformasi

## 📋 Pre-Deployment Checklist

### 1️⃣ Production Tayyorlash

```bash
# Dependencies o'rnatish
npm install

# Production build
npm run build

# Type checking
npm run typecheck

# Build natijasini tekshirish
ls -la dist/
```

### 2️⃣ Environment Variables

`.env.production` fayl yarating:

```bash
# Server Settings
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL=postgresql://username:password@host:port/database
REDIS_URL=redis://username:password@host:port

# Security
JWT_SECRET=your-super-secure-jwt-secret-key-here
ENCRYPTION_KEY=your-32-character-encryption-key

# Payment Gateways
PAYME_MERCHANT_ID=your-payme-merchant-id
PAYME_SECRET_KEY=your-payme-secret-key
CLICK_MERCHANT_ID=your-click-merchant-id
CLICK_SECRET_KEY=your-click-secret-key
UZUM_MERCHANT_ID=your-uzum-merchant-id
UZUM_SECRET_KEY=your-uzum-secret-key

# Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# SMS Service (Eskiz.uz)
ESKIZ_EMAIL=your-eskiz-email
ESKIZ_PASSWORD=your-eskiz-password

# Admin Settings
ADMIN_EMAIL=admin@yourplatform.com
ADMIN_PASSWORD=secure-admin-password
```

## 🌐 Deployment Options

### Option 1: VPS/Dedicated Server (Recommended)

#### A) Server Tayyorlash (Ubuntu 20.04+):

```bash
# Server yangilash
sudo apt update && sudo apt upgrade -y

# Node.js o'rnatish (v18+)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# PM2 o'rnatish (process manager)
sudo npm install -g pm2

# Nginx o'rnatish
sudo apt install nginx

# PostgreSQL o'rnatish
sudo apt install postgresql postgresql-contrib

# Redis o'rnatish
sudo apt install redis-server

# SSL sertifikat uchun Certbot
sudo apt install certbot python3-certbot-nginx
```

#### B) Loyihani Upload qilish:

```bash
# Server ga ssh orqali kirish
ssh root@your-server-ip

# Loyiha papkasini yaratish
mkdir -p /var/www/investment-platform
cd /var/www/investment-platform

# Git orqali kod olish
git clone https://github.com/your-username/investment-platform.git .

# yoki SCP orqali fayl yuklash
scp -r ./project-folder/ root@your-server-ip:/var/www/investment-platform/
```

#### C) Dependencies o'rnatish:

```bash
# Loyiha papkasida
cd /var/www/investment-platform

# Dependencies
npm ci --production

# Build qilish
npm run build

# PM2 bilan ishga tushirish
pm2 start dist/server/node-build.mjs --name "investment-platform"
pm2 save
pm2 startup
```

#### D) Nginx Configuration:

```nginx
# /etc/nginx/sites-available/investment-platform
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    # Static files
    location / {
        root /var/www/investment-platform/dist/spa;
        try_files $uri $uri/ /index.html;
        
        # Cache static files
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # API requests
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";
}
```

```bash
# Nginx configuration faollashtirish
sudo ln -s /etc/nginx/sites-available/investment-platform /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# SSL sertifikat olish
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

#### E) Database Setup:

```bash
# PostgreSQL database yaratish
sudo -u postgres psql

CREATE DATABASE investment_platform;
CREATE USER platform_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE investment_platform TO platform_user;
\q

# Database migration (agar kerak bo'lsa)
# npm run migrate
```

#### F) Firewall sozlash:

```bash
# UFW firewall
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable

# PM2 monitoring
pm2 monit
```

### Option 2: Cloud Hosting (Vercel/Netlify)

#### A) Vercel Deployment:

```bash
# Vercel CLI o'rnatish
npm i -g vercel

# Login qilish
vercel login

# Deploy qilish
vercel --prod

# Environment variables sozlash
vercel env add NODE_ENV production
vercel env add DATABASE_URL your-database-url
# ... boshqa env vars
```

#### B) Netlify Deployment:

```bash
# Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist/spa

# Functions uchun
netlify functions:create
```

### Option 3: Docker Deployment

#### Dockerfile:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Dependencies
COPY package*.json ./
RUN npm ci --only=production

# Source code
COPY . .

# Build
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### docker-compose.yml:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:pass@db:5432/investment_platform
    depends_on:
      - db
      - redis

  db:
    image: postgres:13
    environment:
      - POSTGRES_DB=investment_platform
      - POSTGRES_USER=platform_user
      - POSTGRES_PASSWORD=secure_password
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:6-alpine
    volumes:
      - redis_data:/data

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/ssl
    depends_on:
      - app

volumes:
  postgres_data:
  redis_data:
```

```bash
# Docker bilan deploy
docker-compose up -d

# Logs ko'rish
docker-compose logs -f
```

## 🔄 CI/CD Pipeline (GitHub Actions)

`.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Build project
      run: npm run build
    
    - name: Deploy to server
      uses: appleboy/ssh-action@v0.1.5
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.USERNAME }}
        key: ${{ secrets.SSH_KEY }}
        script: |
          cd /var/www/investment-platform
          git pull origin main
          npm ci --production
          npm run build
          pm2 restart investment-platform
```

## 📊 Monitoring & Maintenance

### A) Server Monitoring:

```bash
# PM2 status
pm2 status
pm2 logs
pm2 monit

# Server resources
htop
df -h
free -m

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### B) Database Backup:

```bash
# PostgreSQL backup
pg_dump -U platform_user -h localhost investment_platform > backup.sql

# Restore
psql -U platform_user -h localhost investment_platform < backup.sql

# Automated backup (crontab)
crontab -e
# 0 2 * * * pg_dump -U platform_user investment_platform > /backups/$(date +\%Y\%m\%d)_backup.sql
```

### C) SSL Certificate Renewal:

```bash
# Certbot auto-renewal
sudo crontab -e
# 0 12 * * * /usr/bin/certbot renew --quiet
```

## 🚨 Security Checklist

- [ ] SSL sertifikat o'rnatilgan
- [ ] Environment variables xavfsiz
- [ ] Database parollari kuchli
- [ ] Firewall sozlangan
- [ ] PM2 process manager ishlatilgan
- [ ] Nginx security headers qo'shilgan
- [ ] Rate limiting qo'shilgan
- [ ] Input validation mavjud
- [ ] SQL injection himoyasi
- [ ] XSS himoyasi
- [ ] CSRF himoyasi

## 📞 Production Issues

### Common Problems:

1. **Port band**: PM2 da boshqa port ishlatish
2. **Memory leaks**: PM2 restart strategiyasi
3. **Database connection**: Connection pooling
4. **File permissions**: chown va chmod
5. **Nginx 502**: Backend server tekshirish

### Logs ko'rish:

```bash
# Application logs
pm2 logs investment-platform

# System logs
journalctl -u nginx
journalctl -u postgresql

# Disk space
du -sh /var/log/*
```

Bu yo'riqnoma bilan production serverga to'liq deploy qila olasiz! 🚀
