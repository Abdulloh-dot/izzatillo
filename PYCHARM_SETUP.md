# 🔧 PyCharm da Loyihani Ishga Tushirish - To'liq Yo'riqnoma

## 📥 1. PyCharm o'rnatish va Loyihani Import qilish

### A) PyCharm Professional yoki Community o'rnatish:
- **Professional** (Tavsiya): Full-stack development uchun
- **Community**: Free version, basic JavaScript support

### B) Loyihani PyCharm ga Import qilish:

```bash
# 1-usul: Git orqali clone qilish
# PyCharm ochish → VCS → Get from Version Control
# Git URL kiriting va Clone tugmasini bosing

# 2-usul: Mavjud papkani ochish
# PyCharm → File → Open
# Loyiha papkasini tanlang → OK
```

## 🚀 2. Initial Setup

### A) Node.js o'rnatish va Sozlash:

**Windows:**
```bash
# Node.js official website dan yuklab oling: https://nodejs.org
# Recommended: v18+ LTS version

# Yoki Chocolatey orqali:
choco install nodejs

# Yoki Winget orqali:
winget install OpenJS.NodeJS
```

**macOS:**
```bash
# Homebrew orqali:
brew install node

# Yoki official installer
```

**Linux (Ubuntu/Debian):**
```bash
# Official NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Yoki snap orqali:
sudo snap install node --classic
```

### B) PyCharm da Node.js configure qilish:

1. **Settings** → **Languages & Frameworks** → **Node.js**
2. **Node interpreter** yo'lini ko'rsating (odatda avtomatik topiladi)
3. **Package manager** tanlang: npm yoki yarn

### C) Dependencies o'rnatish:

```bash
# PyCharm terminal (Alt + F12) yoki external terminal
cd your-project-folder

# Dependencies o'rnatish
npm install

# Yoki yarn ishlatish uchun:
yarn install
```

## ⚙️ 3. Run Configurations Sozlash

### A) npm Scripts orqali (Oson usul):

1. **package.json** faylini oching
2. **"scripts"** bo'limida kerakli script topiladi:
   ```json
   {
     "scripts": {
       "dev": "vite",
       "build": "npm run build:client && npm run build:server",
       "start": "node dist/server/node-build.mjs"
     }
   }
   ```
3. **"dev"** yozuvi yonidagi **▶️** tugmasini bosing

### B) Manual Run Configuration (Professional):

1. **Run** → **Edit Configurations...**
2. **➕** → **npm**
3. Quyidagi parametrlarni to'ldiring:
   ```
   Name: Development Server
   Command: run
   Scripts: dev
   Working directory: [loyiha yo'li]
   Environment variables: NODE_ENV=development
   ```
4. **Apply** → **OK**

### C) Package.json Scripts tushunchasi:

```json
{
  "scripts": {
    "dev": "vite",                    // Development server
    "build": "npm run build:client && npm run build:server", // Production build
    "build:client": "vite build",     // Frontend build
    "build:server": "vite build --config vite.config.server.ts", // Backend build
    "start": "node dist/server/node-build.mjs", // Production server
    "test": "vitest --run",           // Tests
    "typecheck": "tsc"                // TypeScript check
  }
}
```

## 🖥️ 4. Loyihani Ishga Tushirish

### A) Development Mode:

```bash
# Terminal da (PyCharm ichida Ctrl+Alt+T yoki Alt+F12)
npm run dev

# Yoki PyCharm Run Configuration orqali:
Shift + F10  # Run
Ctrl + Shift + F10  # Debug mode
```

### B) Browser da ochish:
- **URL:** `http://localhost:8080`
- **Automatic opening:** Ba'zan avtomatik ochiladi
- **Manual:** Browser ochib URL kiriting

### C) Live Reload:
- Fayllarni o'zgartirganda avtomatik yangilanadi
- **Hot Module Replacement (HMR)** faol
- Console da o'zgarishlar ko'rinadi

## 🔧 5. PyCharm Sozlamalar

### A) Code Formatting:

**Settings** → **Editor** → **Code Style**:

```javascript
// JavaScript/TypeScript settings
{
  "indent": 2,
  "quotes": "double",
  "semicolon": true,
  "trailingComma": "es5"
}
```

**Prettier Integration:**
1. **Settings** → **Languages & Frameworks** → **Prettier**
2. **Prettier package** yo'lini ko'rsating: `node_modules/prettier`
3. **Run for files:** `{**/*,*}.{js,ts,jsx,tsx,css,scss,json,md}`
4. **On save** ni belgilang

### B) ESLint Integration:

1. **Settings** → **Languages & Frameworks** → **JavaScript** → **Code Quality Tools** → **ESLint**
2. **Automatic ESLint configuration** ni yoqing
3. **Run eslint --fix on save** ni belgilang

### C) TypeScript Settings:

1. **Settings** → **Languages & Frameworks** → **TypeScript**
2. **TypeScript service** ni yoqing
3. **Use TypeScript service** for error checking

## 🧩 6. Useful Plugins (Professional)

### A) Frontend Development:
```
- JavaScript and TypeScript ✅ (built-in)
- React Native, React ✅
- Vue.js
- Angular and AngularJS
- Tailwind CSS Intelligence
```

### B) Code Quality:
```
- Prettier ✅
- ESLint ✅
- SonarLint
- Code Glance Pro
```

### C) Development Tools:
```
- GitToolBox
- Rainbow Brackets
- Material Theme UI
- Atom Material Icons
```

**Plugin o'rnatish:**
1. **Settings** → **Plugins**
2. **Marketplace** tab
3. Plugin nomini qidiring → **Install**

## 🐛 7. Debugging

### A) Browser Debugging:

```bash
# Chrome DevTools
F12 → Sources → Breakpoint qo'yish

# React Developer Tools extension o'rnatish
# Chrome Web Store → React Developer Tools
```

### B) PyCharm Debugging (Professional):

1. **JavaScript Debug** configuration yaratish:
   ```
   Name: Debug Frontend
   URL: http://localhost:8080
   Browser: Chrome
   ```

2. **Node.js Debug** configuration:
   ```
   Name: Debug Backend
   Node interpreter: [node yo'li]
   Working directory: [loyiha yo'li]
   JavaScript file: server/index.ts
   ```

### C) Console Debugging:

```javascript
// Console.log debugging
console.log('Debug info:', variable);
console.error('Error:', error);
console.table(arrayData);

// Breakpoint in code
debugger; // Browser da to'xtaydi
```

## 📁 8. File Structure Understanding

```
📁 investment-platform/
├── 📁 client/                 # React frontend
│   ├── 📁 components/ui/      # Reusable UI components
│   ├── 📁 pages/              # Page components
│   │   ├── Index.tsx          # Landing page
│   │   ├── Login.tsx          # Login page
│   │   ├── Register.tsx       # Registration
│   │   ├── Dashboard.tsx      # User dashboard
│   │   └── Admin.tsx          # Admin panel
│   ├── 📁 hooks/              # Custom React hooks
│   ├── 📁 lib/                # Utility functions
│   ├── App.tsx                # Main app component
│   └── global.css             # Global styles
├── 📁 server/                 # Express.js backend
│   ├── 📁 routes/             # API endpoints
│   │   ├── auth.ts            # Authentication
│   │   ├── dashboard.ts       # Dashboard data
│   │   └── admin.ts           # Admin functions
│   └── index.ts               # Server setup
├── 📁 shared/                 # Shared TypeScript types
│   └── api.ts                 # API interfaces
├── 📁 public/                 # Static files
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript config
├── tailwind.config.ts         # Tailwind CSS config
├── vite.config.ts             # Vite frontend config
└── vite.config.server.ts      # Vite backend config
```

## 🔧 9. Terminal Commands Cheat Sheet

```bash
# Project setup
npm install              # Install dependencies
npm ci                   # Clean install (production)

# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server

# Quality checks
npm run typecheck        # TypeScript validation
npm test                 # Run tests
npm run format.fix       # Fix code formatting

# Package management
npm install package-name # Install new package
npm install -D package   # Install dev dependency
npm uninstall package    # Remove package
npm update               # Update packages

# Git commands (PyCharm terminal)
git status               # Check status
git add .                # Stage all changes
git commit -m "message"  # Commit changes
git push                 # Push to remote
git pull                 # Pull from remote
```

## 🚨 10. Common Issues va Yechimlar

### A) Port Already in Use:
```bash
# Problem: Port 8080 band
# Solution 1: Boshqa port ishlatish
npm run dev -- --port 3000

# Solution 2: Process o'ldirish (Windows)
netstat -ano | findstr :8080
taskkill /PID [PID_NUMBER] /F

# Solution 3: Process o'ldirish (Mac/Linux)
lsof -i :8080
kill -9 [PID]
```

### B) Dependencies Issues:
```bash
# Problem: Module not found
# Solution: Clear cache va reinstall
rm -rf node_modules package-lock.json
npm install

# Windows da:
rmdir /s node_modules
del package-lock.json
npm install
```

### C) TypeScript Errors:
```bash
# Problem: TS errors
# Solution: Type check
npm run typecheck

# Clear TypeScript cache
# Settings → Languages & Frameworks → TypeScript → Restart TypeScript service
```

### D) PyCharm Performance:
```bash
# Problem: Slow performance
# Solution: Memory settings
# Help → Edit Custom VM Options
-Xms2g
-Xmx4g
```

### E) Git Integration Issues:
```bash
# Problem: Git not working
# Solution: Configure Git in PyCharm
# Settings → Version Control → Git
# Path to Git executable: /usr/bin/git (Linux/Mac) yoki C:\Program Files\Git\bin\git.exe (Windows)
```

## 🎯 11. Development Workflow

### A) Typical Development Day:

1. **PyCharm ochish** → Loyiha ochish
2. **Git pull** → Oxirgi o'zgarishlarni olish
3. **npm run dev** → Development server ishga tushirish
4. **Browser ochish** → http://localhost:8080
5. **Code yozish** → Real-time preview
6. **Test qilish** → Functionality tekshirish
7. **Git commit & push** → O'zgarishlarni saqlash

### B) File Navigation Shortcuts:

```bash
# PyCharm shortcuts
Ctrl + Shift + N    # File nomi bo'yicha qidirish
Ctrl + N            # Class nomi bo'yicha qidirish
Ctrl + E            # Recent files
Ctrl + Shift + F    # Global search in files
Ctrl + R            # Replace in file
Ctrl + Shift + R    # Replace in project

# Code shortcuts
Ctrl + D            # Duplicate line
Ctrl + Y            # Delete line
Ctrl + /            # Comment/uncomment
Ctrl + Shift + /    # Block comment
Ctrl + Alt + L      # Reformat code
```

### C) Debugging Workflow:

1. **Breakpoint** qo'yish (Click on line number)
2. **Debug mode** da run qilish (Shift + F9)
3. **Variables** inspect qilish
4. **Step over/into/out** tugmalari ishlatish
5. **Console** da expressions bajarish

## 📱 12. Mobile Development Testing

```bash
# Network IP topish
ipconfig              # Windows
ifconfig              # Mac/Linux

# Mobile device da ochish
http://[your-ip]:8080

# Masalan:
http://192.168.1.100:8080
```

### A) Mobile Debugging:
1. **Chrome DevTools** → **Device Mode** (Ctrl + Shift + M)
2. **Responsive Design Mode** in Firefox
3. **Real device testing** network IP orqali

Bu yo'riqnoma bilan PyCharm da loyihangizni professional darajada develop qila olasiz! 🚀

Agar biror qadamda muammo bo'lsa, PyCharm ning **Help** → **Find Action** (Ctrl+Shift+A) orqali kerakli funksiyani toping.
