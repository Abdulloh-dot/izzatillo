# 🚀 Railway Deployment Guide

## Tezkor Deployment (5 daqiqa!)

### 1. Railway CLI O'rnatish
```bash
npm install -g @railway/cli
```

### 2. Railway Login
```bash
railway login
```

### 3. Project Yaratish
```bash
railway init
```

### 4. Deploy Qilish
```bash
railway up
```

### 5. Environment Variables Sozlash
Railway dashboard da quyidagi o'zgaruvchilarni sozlang:

```
ADMIN_EMAIL=sizning-admin@email.com
ADMIN_PASSWORD=sizning-xavfsiz-parolingiz
JWT_SECRET=random-secret-key-123xyz
NODE_ENV=production
```

## 🎯 Deployment URL

Deployment tugagach, Railway sizga URL beradi:
`https://your-project-name.railway.app`

## ✅ Deployment Tekshirish

1. **Health Check:** `https://your-url.railway.app/api/ping`
2. **Admin Login:** `https://your-url.railway.app/login`
3. **Platform:** `https://your-url.railway.app`

## 🔧 Keyingi Qadamlar

1. **Custom Domain** - Railway dashboard da o'z domeningizni ulang
2. **SSL Certificate** - Avtomatik sozlanadi
3. **Monitoring** - Railway dashboard da monitoring ko'ring
4. **Logs** - `railway logs` buyrug'i bilan

## 💡 Pro Tips

- Railway avtomatik scale qiladi
- Database kerak bo'lsa Railway da PostgreSQL qo'shing
- Environment variables xavfsiz saqlanadi
- Git push qilganingizda avtomatik deploy bo'ladi

## 🆘 Muammo bo'lsa

```bash
railway logs  # Loglarni ko'rish
railway status  # Status tekshirish
railway open  # Browserda ochish
```

**Juda oson! 5 daqiqada production da ishlaydigan platform! 🎉**
