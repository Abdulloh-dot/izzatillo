# 🚀 Investment Platform - Deployment Guide

## Deployment Opsiyalari

### 1. **Cloud Platformlar (Tavsiya etiladi)**

#### **Vercel (Eng oson)**
```bash
npm install -g vercel
vercel login
vercel --prod
```
- ✅ Bepul hosting
- ✅ Avtomatik SSL
- ✅ CDN bilan tezlik
- ✅ Git integratsiyasi

#### **Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod
```
- ✅ Bepul hosting
- ✅ Continuous deployment
- ✅ Form handling

#### **Railway (Backend uchun ideal)**
```bash
npm install -g @railway/cli
railway login
railway deploy
```
- ✅ Database bilan
- ✅ Environment variables
- ✅ Automatic scaling

### 2. **VPS/Dedicated Server**

#### **Digital Ocean / Linode / Vultr**
```bash
# Server setup
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone va setup
git clone [your-repo-url]
cd investment-platform
npm install
npm run build

# PM2 bilan production
npm install -g pm2
pm2 start npm --name "investment-platform" -- start
pm2 startup
pm2 save
```

#### **Nginx konfiguratsiyasi**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 3. **Docker Deployment**

#### **Dockerfile yaratish**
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

#### **Docker Compose**
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

## 🔒 Security Settings

### Admin Credentials (JUDA MUHIM!)
```env
# .env faylida saqlang
ADMIN_EMAIL=your-secret-admin@email.com
ADMIN_PASSWORD=your-very-strong-password-123!@#
JWT_SECRET=your-super-secret-jwt-key-random-string
```

### Environment Variables
```env
NODE_ENV=production
DATABASE_URL=your-database-connection-string
SMTP_HOST=your-email-host
SMTP_USER=your-email-username
SMTP_PASS=your-email-password
```

## 📋 Deployment Checklist

### Pre-deployment
- [ ] Admin email va parolni o'zgartiring
- [ ] JWT secret key o'rnating
- [ ] Production database sozlang
- [ ] SSL sertifikat sozlang
- [ ] Environment variables tekshiring
- [ ] Security headers qo'shing

### Post-deployment
- [ ] Admin login test qiling
- [ ] Payment system test qiling
- [ ] Email notifications test qiling
- [ ] Database backup sozlang
- [ ] Monitoring o'rnating
- [ ] Error logging sozlang

## 🛠 Database Setup

### PostgreSQL (Production uchun tavsiya)
```sql
-- Admin user yaratish
INSERT INTO users (id, email, password, is_admin, created_at) 
VALUES ('admin_001', 'your-admin@email.com', 'hashed_password', true, NOW());
```

### MongoDB
```javascript
// Admin user yaratish
db.users.insertOne({
  _id: 'admin_001',
  email: 'your-admin@email.com', 
  password: 'hashed_password',
  isAdmin: true,
  createdAt: new Date()
});
```

## 🔧 Monitoring va Maintenance

### Log Monitoring
```bash
# PM2 logs
pm2 logs investment-platform

# Custom logging
tail -f /var/log/investment-platform.log
```

### Health Checks
```bash
# Server health
curl http://your-domain.com/api/ping

# Database connection
curl http://your-domain.com/api/health
```

## 💡 Tavsiyalar

1. **Xavfsizlik:**
   - Admin credentials hech qayerda share qilmang
   - 2FA sozlang
   - Regular backup oling

2. **Performance:**
   - CDN ishlating
   - Database indexing
   - Caching sozlang

3. **Monitoring:**
   - Uptime monitoring
   - Error tracking (Sentry)
   - Performance monitoring

## 📞 Yordam

Deployment jarayonida muammo bo'lsa:
1. Error loglarni tekshiring
2. Environment variables to'g'riligini tasdiqlang  
3. Database connection tekshiring
4. Port va firewall sozlamalarini ko'ring

## 🎯 Men sizga yordam bera olaman

Agar o'zingiz deploy qilishda qiyinchilik bo'lsa, men sizga quyidagi xizmatlarni taklif qila olaman:

1. ✅ **To'liq deployment setup**
2. ✅ **Domain va SSL sozlash**  
3. ✅ **Database migratsiya**
4. ✅ **Security konfiguratsiya**
5. ✅ **Monitoring setup**

Shunchaki menga yozing va men barcha ishlarni professional darajada bajarib beraman! 🚀
