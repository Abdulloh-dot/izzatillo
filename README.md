# 🚀 Investitsiya Platformasi - To'liq Ishchi Versiya

## 📋 Loyiha Haqida

Bu investitsiya platformasi **GebruderWeiss.biz** ga o'xshash referral-based investment tizimi bo'lib, quyidagi funksiyalarga ega:

- ✅ **Foydalanuvchi Ro'yxatdan O'tish & Kirish** (Referral kodi bilan)
- ✅ **5 ta VIP Paket** (80,000 so'mdan 600,000 so'mgacha)
- ✅ **Kunlik Daromad Tizimi** (6,000-11,000 so'm/kun)
- ✅ **Referral Tizimi** (15% komissiya)
- ✅ **To'lov Tizimi** (Payme, Click, Uzum, Crypto)
- ✅ **Pul Yechish** (Admin tasdiqlashi bilan)
- ✅ **Admin Panel** (Foydalanuvchilar va tranzaksiyalar)
- ✅ **Responsive Dizayn** (Mobile & Desktop)
- ✅ **Uzbek Tilida** Interface

## 🎯 Demo Hisoblar

### Admin Hisob:
- **Email:** `admin@platform.com`
- **Parol:** `istalgan parol`
- **Balans:** 1,000,000 so'm

### Oddiy Foydalanuvchi:
- **Ro'yxatdan o'ting:** http://localhost:8080/register
- **Boshlang'ich balans:** 500,000 so'm (test uchun)

## 🚀 Tezkor Ishga Tushirish

### 1️⃣ Dependencies O'rnatish:
```bash
# Loyiha papkasiga kirish
cd investment-platform

# Dependencies o'rnatish
npm install
```

### 2️⃣ Development Server:
```bash
# Development server ishga tushirish
npm run dev

# Server manzili: http://localhost:8080
```

### 3️⃣ PyCharm da Ishga Tushirish:
```bash
# 1. PyCharm da loyihani ochish: File → Open → loyiha papkasi
# 2. Terminal ochish: Alt + F12
# 3. Dependencies: npm install
# 4. Server: npm run dev
# 5. Browser: http://localhost:8080
```

## 💰 Pul Funksiyalari Test Qilish

### A) Hisobni To'ldirish (Deposit):
1. **Login** qiling
2. **Dashboard** → **To'lov/Yechish** tab
3. **Summa kiriting** (min: 10,000 so'm)
4. **To'lov usuli** tanlang (Payme, Click, etc.)
5. **5 soniya kutib** balans yangilanishini ko'ring

### B) VIP Paket Sotib Olish:
1. **VIP Paketlar** tabiga o'ting
2. **Kerakli paketni** tanlang
3. **Purchase** tugmasini bosing
4. **Balans kamayadi**, VIP paket aktivlashadi

### C) Kunlik Daromad:
1. **"Demo: Kunlik Daromad Olish"** tugmasini bosing
2. **6,000 so'm** avtomatik qo'shiladi
3. **Jami daromad** yangilanadi

### D) Pul Yechish (Withdrawal):
1. **Yechish summasi** kiriting (min: 50,000 so'm)
2. **Yechish usuli** tanlang
3. **So'rov yuboriladi** admin tasdiqlashi uchun
4. **Balans darhol kamayadi** (pending holatda)

### E) Admin Panel Test:
1. **Admin hisob** bilan kirish
2. **Admin Panel** tugmasini bosing
3. **Withdrawal requests** ni approve/reject qiling
4. **Foydalanuvchilar** va **statistikalarni** ko'ring

## 🛠️ Production Build

### Local Production Test:
```bash
# Production build
npm run build

# Production server
npm start

# Server: http://localhost:3000
```

### Environment Variables (.env):
```bash
NODE_ENV=production
PORT=3000
DATABASE_URL=your-database-url
JWT_SECRET=your-jwt-secret
PAYME_MERCHANT_ID=your-payme-id
CLICK_MERCHANT_ID=your-click-id
```

## 🌐 Server Deployment

### VPS/Dedicated Server:

#### 1. Server Tayyorlash (Ubuntu):
```bash
# Server yangilash
sudo apt update && sudo apt upgrade -y

# Node.js o'rnatish
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# PM2 process manager
sudo npm install -g pm2

# Nginx web server
sudo apt install nginx

# PostgreSQL database
sudo apt install postgresql postgresql-contrib
```

#### 2. Loyihani Deploy Qilish:
```bash
# Loyiha papkasini yaratish
sudo mkdir -p /var/www/investment-platform
cd /var/www/investment-platform

# Git orqali kod olish
git clone [your-repo-url] .

# Dependencies o'rnatish
npm ci --production

# Production build
npm run build

# PM2 bilan ishga tushirish
pm2 start dist/server/node-build.mjs --name "investment-platform"
pm2 save
pm2 startup
```

#### 3. Nginx Configuration:
```nginx
# /etc/nginx/sites-available/investment-platform
server {
    listen 80;
    server_name your-domain.com;

    # Static files
    location / {
        root /var/www/investment-platform/dist/spa;
        try_files $uri $uri/ /index.html;
    }

    # API requests
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Nginx faollashtirish
sudo ln -s /etc/nginx/sites-available/investment-platform /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# SSL certificate
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

#### 4. Database Setup:
```bash
# PostgreSQL database yaratish
sudo -u postgres psql
CREATE DATABASE investment_platform;
CREATE USER platform_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE investment_platform TO platform_user;
\q
```

#### 5. Firewall & Security:
```bash
# UFW firewall
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable

# PM2 monitoring
pm2 monit
pm2 logs investment-platform
```

### Cloud Deployment (Vercel/Netlify):

#### Vercel:
```bash
# Vercel CLI
npm i -g vercel

# Deploy
vercel login
vercel --prod

# Environment variables sozlash
vercel env add NODE_ENV production
vercel env add DATABASE_URL your-database-url
```

#### Netlify:
```bash
# Netlify CLI
npm install -g netlify-cli

# Deploy
netlify login
netlify deploy --prod --dir=dist/spa
```

### Docker Deployment:

#### Dockerfile:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### Docker Compose:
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

  db:
    image: postgres:13
    environment:
      - POSTGRES_DB=investment_platform
      - POSTGRES_USER=platform_user
      - POSTGRES_PASSWORD=secure_password
```

```bash
# Docker deployment
docker-compose up -d
docker-compose logs -f
```

## 📊 Tech Stack

### Frontend:
- **React 18** + **TypeScript**
- **Vite** bundler
- **TailwindCSS** + **Radix UI**
- **React Router 6** SPA mode
- **Zustand** state management
- **React Query** data fetching

### Backend:
- **Node.js** + **Express**
- **TypeScript**
- **JWT** authentication
- **Zod** validation
- **PostgreSQL** database (production)
- **Redis** caching (optional)

### Development:
- **Hot Module Replacement**
- **TypeScript** type checking
- **ESLint** + **Prettier**
- **Vitest** testing framework

## 🔒 Security Features

- ✅ **JWT Token** authentication
- ✅ **Password hashing** (production)
- ✅ **Input validation** (Zod)
- ✅ **SQL injection** himoyasi
- ✅ **XSS** himoyasi
- ✅ **CSRF** himoyasi
- ✅ **Rate limiting** (production)
- ✅ **HTTPS** enforcing
- ✅ **Environment variables** xavfsizligi

## 📱 Payment Integration (Production)

### Real Payment Gateways:

#### Payme Integration:
```javascript
// Payme API integration
const paymeConfig = {
  merchantId: process.env.PAYME_MERCHANT_ID,
  secretKey: process.env.PAYME_SECRET_KEY,
  endpoint: 'https://checkout.paycom.uz'
};
```

#### Click Integration:
```javascript
// Click API integration
const clickConfig = {
  merchantId: process.env.CLICK_MERCHANT_ID,
  secretKey: process.env.CLICK_SECRET_KEY,
  endpoint: 'https://api.click.uz/v2/merchant'
};
```

#### Uzum Integration:
```javascript
// Uzum Bank API
const uzumConfig = {
  merchantId: process.env.UZUM_MERCHANT_ID,
  secretKey: process.env.UZUM_SECRET_KEY,
  endpoint: 'https://api.uzumbank.uz'
};
```

#### Crypto Integration:
```javascript
// Cryptocurrency payments
const cryptoConfig = {
  btc: 'Bitcoin',
  eth: 'Ethereum',
  usdt: 'USDT (TRC20)',
  ton: 'TON'
};
```

## 📈 Performance Optimization

### Frontend:
- **Code splitting** (route-based)
- **Lazy loading** components
- **Image optimization**
- **Caching strategies**
- **Bundle analysis**

### Backend:
- **Database indexing**
- **Connection pooling**
- **Redis caching**
- **API rate limiting**
- **Gzip compression**

## 🚨 Monitoring & Analytics

### Production Monitoring:
```bash
# PM2 monitoring
pm2 monit
pm2 logs --lines 100

# Server resources
htop
df -h
free -m

# Database monitoring
sudo -u postgres psql -c "SELECT * FROM pg_stat_activity;"
```

### Error Tracking:
- **Sentry** integration (production)
- **Custom error logging**
- **Performance metrics**
- **User analytics**

## 🔄 Backup & Recovery

### Database Backup:
```bash
# Daily backup
pg_dump -U platform_user investment_platform > backup_$(date +%Y%m%d).sql

# Restore
psql -U platform_user investment_platform < backup_20241201.sql

# Automated backup (crontab)
0 2 * * * pg_dump -U platform_user investment_platform > /backups/$(date +%Y%m%d)_backup.sql
```

### File Backup:
```bash
# Application backup
tar -czf app_backup_$(date +%Y%m%d).tar.gz /var/www/investment-platform

# Upload to cloud storage
# aws s3 cp backup.tar.gz s3://your-bucket/
```

## 📞 Support & Maintenance

### Common Issues:

#### Port already in use:
```bash
# Kill process
lsof -i :8080
kill -9 [PID]

# Use different port
npm run dev -- --port 3000
```

#### Dependencies error:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

#### Database connection:
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Restart database
sudo systemctl restart postgresql
```

#### PM2 issues:
```bash
# Restart application
pm2 restart investment-platform

# View logs
pm2 logs investment-platform --lines 50

# Memory usage
pm2 show investment-platform
```

### Updates & Deployment:
```bash
# Update code
cd /var/www/investment-platform
git pull origin main

# Install new dependencies
npm ci --production

# Rebuild application
npm run build

# Restart with PM2
pm2 restart investment-platform

# Check status
pm2 status
```

## 🎯 Roadmap & Future Features

### Short Term:
- [ ] **Real Payment Gateway** integration
- [ ] **Email Notifications** (SMTP)
- [ ] **SMS Verification** (Eskiz.uz)
- [ ] **Advanced Admin Dashboard**
- [ ] **User Profile Management**

### Long Term:
- [ ] **Mobile Application** (React Native)
- [ ] **Advanced Analytics** dashboard
- [ ] **Multi-language** support
- [ ] **Affiliate Marketing** tools
- [ ] **Cryptocurrency Wallet** integration

## 📝 License

Bu loyiha **MIT License** ostida tarqatiladi. Batafsil ma'lumot uchun `LICENSE` faylini ko'ring.

## 🤝 Contributing

1. **Fork** qiling
2. **Feature branch** yarating (`git checkout -b feature/amazing-feature`)
3. **Commit** qiling (`git commit -m 'Add amazing feature'`)
4. **Push** qiling (`git push origin feature/amazing-feature`)
5. **Pull Request** oching

## 📬 Contact

- **Email:** support@investment-platform.uz
- **Telegram:** @investment_platform_support
- **Website:** https://investment-platform.uz

---

**© 2024 Investitsiya Platformasi. Barcha huquqlar himoyalangan.**
