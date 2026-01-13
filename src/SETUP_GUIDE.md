# 🚀 Panduan Setup Dashboard ArsFonee di VSCode

## 📋 Langkah-langkah Setup

### **STEP 1: Buat Project Baru**
```bash
npm create vite@latest arsfonee-dashboard -- --template react-ts
cd arsfonee-dashboard
```

### **STEP 2: Install Dependencies**
```bash
npm install lucide-react recharts motion
npm install tailwindcss@next @tailwindcss/vite@next
npm install
```

### **STEP 3: Copy File Konfigurasi**

Copy file-file berikut dari Figma Make ke project Vite:

#### **File Root Project:**
- `package.json` → ganti dengan yang di bawah
- `vite.config.ts` → copy dari bawah
- `tsconfig.json` → copy dari bawah
- `index.html` → copy dari bawah

#### **Folder src/:**
- `App.tsx` → copy dari Figma Make
- `main.tsx` → copy dari bawah

#### **Folder src/styles/:**
- Buat folder `styles` di dalam `src/`
- Copy file `globals.css` dari Figma Make

#### **Folder src/components/:**
- Buat folder `components` di dalam `src/`
- Copy SEMUA file `.tsx` dari folder `components/` Figma Make
  - Sidebar.tsx
  - Header.tsx
  - LoginPage.tsx
  - SplashScreen.tsx
  - SummaryCards.tsx
  - SalesChart.tsx
  - OrdersTable.tsx
  - ProductPage.tsx
  - TransactionPage.tsx
  - CustomerPage.tsx
  - ReportPage.tsx
  - ShippingPage.tsx
  - SettingsPage.tsx

#### **Folder src/components/ui/:**
- Buat folder `ui` di dalam `src/components/`
- Copy SEMUA file dari folder `components/ui/` Figma Make

#### **Folder src/components/figma/:**
- Buat folder `figma` di dalam `src/components/`
- Copy file `ImageWithFallback.tsx` dari Figma Make

### **STEP 4: Jalankan Project**
```bash
npm run dev
```

Buka browser: **http://localhost:5173** 🎉

---

## 📁 Struktur Folder Akhir

```
arsfonee-dashboard/
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── ... (semua file ui)
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── LoginPage.tsx
│   │   ├── SplashScreen.tsx
│   │   ├── SummaryCards.tsx
│   │   ├── SalesChart.tsx
│   │   ├── OrdersTable.tsx
│   │   ├── ProductPage.tsx
│   │   ├── TransactionPage.tsx
│   │   ├── CustomerPage.tsx
│   │   ├── ReportPage.tsx
│   │   ├── ShippingPage.tsx
│   │   └── SettingsPage.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## ⚠️ Tips Penting

1. **Pastikan semua import path benar** - React Vite pakai `./` untuk relative import
2. **Jangan lupa install dependencies** sebelum run
3. **Kalau error "module not found"** - cek nama file dan folder (case sensitive!)
4. **Port default Vite: 5173** bukan 3000

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'lucide-react'"
```bash
npm install lucide-react
```

### Error: "Cannot find module 'recharts'"
```bash
npm install recharts
```

### Error: "Cannot find module 'motion/react'"
```bash
npm install motion
```

### Error saat build/compile
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Need Help?
Jika ada error, cek:
1. Semua dependencies sudah terinstall?
2. Semua file sudah dicopy dengan benar?
3. Path import sudah benar?
4. Node.js versi minimal 18.x?

Happy coding! 🚀
