# 🧪 Test Qilish Yo'riqnomasi - Investitsiya Platformasi

## 🚀 **Platformani Test Qilish**

### **Live Demo URL:**
**https://izzatillo-center.uz**

---

## 🔐 **1. Login Test**

### **Admin Hisob:**
- **URL:** `/login`
- **Email:** `admin@platform.com`
- **Parol:** `istalgan parol` (har qanday parol qabul qilinadi)
- **Natija:** 1,000,000 so'm balans bilan dashboard

### **Yangi Foydalanuvchi:**
- **URL:** `/register` 
- **Demo balans:** 500,000 so'm avtomatik beriladi
- **Referral kodi:** `ADMIN123` (Admin dan bonus olish uchun)

---

## 💰 **2. Pul Funksiyalari Test**

### **A) Hisobni To'ldirish (Deposit):**
```
1. Dashboard → To'lov/Yechish tab
2. Summa: 100,000 so'm (10k-10M orasida)
3. Usul: Payme/Click/Uzum/Crypto tanlang
4. "Payme" tugmasini bosing
5. 5 soniya kuting (95% success rate)
6. Balans avtomatik yangilanadi
```

### **B) VIP Paket Sotib Olish:**
```
1. VIP Paketlar tabiga o'ting
2. Istalgan paketni tanlang:
   - VIP 1: 80k → 120k (20 kun)
   - VIP 2: 150k → 300k (50 kun)  
   - VIP 3: 300k → 800k (100 kun)
   - VIP 4: 450k → 1.08M (120 kun)
   - VIP 5: 600k → 1.98M (180 kun)
3. "Purchase" tugmasini bosing
4. Balans kamayadi, paket aktivlashadi
```

### **C) Kunlik Daromad:**
```
1. "🎁 Demo: Kunlik Daromad Olish" tugmasini bosing
2. 6,000 so'm avtomatik qo'shiladi
3. Jami daromad statistikasi yangilanadi
```

### **D) Pul Yechish:**
```
1. Yechish summasi: 50,000+ so'm
2. Usul: Payme/Click/Uzum/Crypto
3. "Yechish So'rovi" bosing
4. Balans darhol kamayadi (pending holatda)
5. Admin tasdiqlashi kerak
```

---

## 👨‍💼 **3. Admin Panel Test**

### **Admin Funksiyalar:**
```
1. Admin hisob bilan kirish
2. "Admin Panel" tugmasi paydo bo'ladi
3. Admin panel da:
   - Foydalanuvchilar ro'yxati
   - Tranzaksiyalar tarixi
   - Pending withdrawal requests
   - Platform statistikalari
```

### **Withdrawal Approval:**
```
1. "Pending Withdrawals" tabiga o'ting
2. Yechish so'rovlarini ko'ring
3. ✅ (Approve) yoki ❌ (Reject) tugmalarini bosing
4. Approve: Pul foydalanuvchiga o'tadi
5. Reject: Pul qaytariladi
```

---

## 🔗 **4. Referral Test**

### **Referral Link Test:**
```
1. Dashboard → Takliflar tab
2. Referral linkni copy qiling
3. Yangi browser/incognito da link ochiladi
4. Ro'yxatdan o'tganda taklif kodi avtomatik to'ldiriladi
5. Registration dan keyin:
   - Yangi user: 500k demo balans
   - Referrer: 50k bonus oladi
```

### **VIP Referral Bonus:**
```
1. Referral orqali kelgan user VIP sotib olsin
2. Referrer avtomatik 15% bonus oladi
3. Tranzaksiyalar tarixida ko'rinadi
```

---

## 📱 **5. Mobile Test**

### **Responsive Test:**
```
- Chrome DevTools → Device Mode (Ctrl+Shift+M)
- iPhone/Android simulator
- Real device da: [your-ip]:8080
```

---

## 🧪 **6. Stress Test**

### **Multiple Users:**
```
1. Bir nechta browser tab ochib turli userlar yarating
2. Bir vaqtda VIP sotib oling
3. Balanslar to'g'ri yangilanishini tekshiring
4. Admin panelda barcha ma'lumotlar ko'rinishini tasdiqlang
```

### **Transaction Volume:**
```
1. Ko'p miqdorda deposit/withdrawal qiling
2. Server performance ni kuzating
3. Ma'lumotlar yo'qolmasligini tekshiring
```

---

## 🔍 **7. Error Handling Test**

### **Invalid Inputs:**
```
- 0 yoki manfiy summa kiritish
- Balansdan ko'p VIP sotib olishga urinysh
- Bo'sh fieldlar bilan registration
- Noto'g'ri email format
- Kichik withdrawal summa (50k dan kam)
```

### **Network Errors:**
```
- Internet uzilib qolganda
- Server restart paytida
- API timeout hollari
```

---

## 📊 **8. Expected Results**

### **✅ Success Indicators:**
- Login/Registration 100% ishlaydi
- Balans real-time yangilanadi
- VIP paketlar to'g'ri hisoblaydi
- Referral bonuslari avtomatik
- Admin approval system ishlaydi
- Mobile responsive design
- Uzbek tilida interface

### **⚠️ Known Limitations:**
- Ma'lumotlar server restart da yo'qoladi (demo uchun)
- Real payment gateway yo'q (simulation)
- Email notifications yo'q
- Real-time notifications yo'q

---

## 🐛 **9. Bug Reporting**

### **Agar xato topsangiz:**
1. **Xato tavsifi:** Nima bo'ldi?
2. **Qadam-qadam:** Qanday takrorlash mumkin?
3. **Browser:** Chrome/Firefox/Safari?
4. **Device:** Desktop/Mobile?
5. **Screenshot:** Agar mumkin bo'lsa

---

## 🚀 **10. Local Development Test**

### **Mahalliy test uchun:**
```bash
# Node.js o'rnatgandan keyin:
cd loyiha-papkasi
npm install
npm run dev

# Browser: http://localhost:8080
```

### **Production Build Test:**
```bash
npm run build
npm start

# Browser: http://localhost:3000
```

---

## 📞 **Test Support**

Agar test paytida muammo bo'lsa:
1. Browser console ni tekshiring (F12)
2. Network tab da API calls ni ko'ring
3. Server logs ni monitor qiling
4. README.md ni o'qing

**Test qiling va bug toping!** 🕵️‍♂️✨
