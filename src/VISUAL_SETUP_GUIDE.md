# 🎨 PANDUAN VISUAL SETUP DASHBOARD ARSFONEE

## 🖼️ Struktur Folder Final yang Harus Kamu Buat

```
arsfonee-dashboard/
│
├── 📄 package.json                    ← Config dependencies
├── 📄 vite.config.ts                  ← Config Vite + Tailwind
├── 📄 tsconfig.json                   ← Config TypeScript
├── 📄 index.html                      ← HTML entry point
├── 📄 .gitignore                      ← Git ignore file
├── 📄 README.md                       ← Documentation
│
├── 📁 node_modules/                   ← (auto-generated setelah npm install)
│
├── 📁 public/                         ← (auto-generated oleh Vite)
│
└── 📁 src/
    │
    ├── 📄 main.tsx                    ← Entry point React
    ├── 📄 App.tsx                     ← Main App component
    │
    ├── 📁 styles/
    │   └── 📄 globals.css             ← Global CSS + Tailwind
    │
    └── 📁 components/
        │
        ├── 📄 Sidebar.tsx             ← Navigasi sidebar
        ├── 📄 Header.tsx              ← Header dengan notif & logout
        ├── 📄 LoginPage.tsx           ← Halaman login
        ├── 📄 SplashScreen.tsx        ← Splash screen animasi ⭐
        ├── 📄 SummaryCards.tsx        ← Card summary dashboard
        ├── 📄 SalesChart.tsx          ← Chart penjualan
        ├── 📄 OrdersTable.tsx         ← Tabel pesanan
        ├── 📄 ProductPage.tsx         ← Halaman produk
        ├── 📄 TransactionPage.tsx     ← Halaman transaksi
        ├── 📄 CustomerPage.tsx        ← Halaman customer
        ├── 📄 ReportPage.tsx          ← Halaman laporan
        ├── 📄 ShippingPage.tsx        ← Halaman pengiriman
        ├── 📄 SettingsPage.tsx        ← Halaman pengaturan
        │
        ├── 📁 ui/                     ← 48 UI components
        │   ├── 📄 button.tsx
        │   ├── 📄 input.tsx
        │   ├── 📄 card.tsx
        │   ├── 📄 table.tsx
        │   └── ... (44 files lagi)
        │
        └── 📁 figma/                  ← Figma components
            └── 📄 ImageWithFallback.tsx
```

---

## 📋 STEP-BY-STEP VISUAL

### **STEP 1: Buka Terminal** 
```
┌─────────────────────────────────────┐
│ > Windows: PowerShell / CMD         │
│ > Mac/Linux: Terminal               │
└─────────────────────────────────────┘
```

### **STEP 2: Buat Project Baru**
```bash
npm create vite@latest arsfonee-dashboard -- --template react-ts
```

```
📂 Folder "arsfonee-dashboard" akan dibuat
   dengan struktur dasar Vite + React + TypeScript
```

### **STEP 3: Masuk ke Folder**
```bash
cd arsfonee-dashboard
```

### **STEP 4: Install Dependencies**
```bash
npm install
npm install lucide-react recharts motion
npm install tailwindcss@next @tailwindcss/vite@next
```

```
⏳ Loading...
✅ Dependencies terinstall di node_modules/
```

---

## 🎯 COPY FILES DARI FIGMA MAKE

### **VISUAL: Tab Code di Figma Make**
```
┌────────────────────────────────────────────────┐
│  Figma Make                                    │
│  ┌──────────┬──────────┐                      │
│  │ Preview  │  Code  ← KLIK INI               │
│  └──────────┴──────────┘                      │
│                                                │
│  📁 File Explorer     │  📝 Code Editor        │
│  ├── 📄 App.tsx      │  import { useState }   │
│  ├── 📄 main.tsx     │  from 'react'...       │
│  ├── 📁 components   │                        │
│  │   ├── Sidebar.tsx│  [Select All: Ctrl+A] │
│  │   └── ...         │  [Copy: Ctrl+C]       │
│  └── 📁 styles       │                        │
└────────────────────────────────────────────────┘
```

### **CARA COPY:**
1. **Klik file** di File Explorer (kiri)
2. **Ctrl + A** (select all kode)
3. **Ctrl + C** (copy)
4. Buka **VSCode**
5. Buka/buat file yang sama
6. **Ctrl + V** (paste)
7. **Ctrl + S** (save)

---

## 🗂️ CHECKLIST COPY (Print & Centang!)

### ✅ **FASE 1: Config Files (5 menit)**
```
┌──────────────────────────────────────┐
│ □ package.json                       │
│ □ vite.config.ts                     │
│ □ tsconfig.json                      │
│ □ index.html                         │
│ □ .gitignore                         │
└──────────────────────────────────────┘
```

### ✅ **FASE 2: Main Files (5 menit)**
```
┌──────────────────────────────────────┐
│ □ src/main.tsx                       │
│ □ src/App.tsx                        │
│ □ src/styles/globals.css             │
└──────────────────────────────────────┘
```

### ✅ **FASE 3: Components (10 menit)**
```
┌──────────────────────────────────────┐
│ □ Sidebar.tsx                        │
│ □ Header.tsx                         │
│ □ LoginPage.tsx                      │
│ □ SplashScreen.tsx    ⭐ BARU        │
│ □ SummaryCards.tsx                   │
│ □ SalesChart.tsx                     │
│ □ OrdersTable.tsx                    │
│ □ ProductPage.tsx                    │
│ □ TransactionPage.tsx                │
│ □ CustomerPage.tsx                   │
│ □ ReportPage.tsx                     │
│ □ ShippingPage.tsx                   │
│ □ SettingsPage.tsx                   │
└──────────────────────────────────────┘
```

### ✅ **FASE 4: UI Components (10 menit)**
```
┌──────────────────────────────────────┐
│ □ components/ui/ (48 files)          │
│   Tip: Copy folder sekaligus!        │
└──────────────────────────────────────┘
```

### ✅ **FASE 5: Figma Components (1 menit)**
```
┌──────────────────────────────────────┐
│ □ components/figma/                  │
│   ImageWithFallback.tsx              │
└──────────────────────────────────────┘
```

---

## 🚀 JALANKAN PROJECT

```bash
npm run dev
```

### **OUTPUT yang Benar:**
```
  VITE v6.0.1  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### **Buka Browser:**
```
🌐 http://localhost:5173

👀 Kamu akan lihat:
   1. Splash Screen (2.5 detik)
      - Logo smartphone berputar ✨
      - "ArsFonee" muncul huruf per huruf
   
   2. Login Page
      - Username: admin
      - Password: admin123
   
   3. Dashboard Main
      - Sidebar kiri
      - Header atas
      - Konten dashboard
```

---

## 🎨 VISUAL: Apa yang Kamu Lihat?

### **1. Splash Screen (2.5 detik)**
```
┌─────────────────────────────────────────┐
│                                         │
│            📱 (Logo berputar)           │
│                                         │
│         A r s F o n e e                 │
│         (muncul 1 per 1)                │
│                                         │
│        Admin Dashboard                  │
│                                         │
│           • • •                         │
│         (loading dots)                  │
│                                         │
└─────────────────────────────────────────┘
```

### **2. Login Page**
```
┌─────────────────────────────────────────┐
│                                         │
│          📱 ArsFonee                    │
│        Admin Dashboard                  │
│                                         │
│    ┌─────────────────────────────┐     │
│    │ Username                    │     │
│    └─────────────────────────────┘     │
│                                         │
│    ┌─────────────────────────────┐     │
│    │ Password         👁️         │     │
│    └─────────────────────────────┘     │
│                                         │
│    ┌─────────────────────────────┐     │
│    │         MASUK               │     │
│    └─────────────────────────────┘     │
│                                         │
└─────────────────────────────────────────┘
```

### **3. Dashboard Main**
```
┌─────────────────────────────────────────────────────────┐
│ ┌──────┐ Dashboard    🔍 Search   🔔(2)  👤 Admin ▼    │
│ │ 📱   │──────────────────────────────────────────────│
│ │ArsFo │ Semangat masih banyak yang perlu kamu        │
│ │      │ pikirkan!!                                   │
│ │📊 Das├──────────────────────────────────────────────│
│ │📦 Pro│  ┌─────────┐ ┌─────────┐ ┌─────────┐        │
│ │💰 Tra│  │ Total   │ │ Produk  │ │ Customer│        │
│ │👤 Cus│  │Penjualan│ │ Terjual │ │  Aktif  │        │
│ │📊 Lap│  └─────────┘ └─────────┘ └─────────┘        │
│ │🚚 Pen│                                               │
│ │⚙️ Pen│  [CHART PENJUALAN]                           │
│ │      │                                               │
│ │      │  [TABEL PESANAN TERBARU]                     │
│ └──────┘                                               │
└─────────────────────────────────────────────────────────┘
```

---

## ✅ SELESAI!

### **Kamu Berhasil Kalau:**
- ✅ Splash screen muncul dengan animasi
- ✅ Login page tampil dengan form
- ✅ Dashboard bisa dibuka setelah login
- ✅ Sidebar menu berfungsi
- ✅ Logout dengan konfirmasi modal
- ✅ Tidak ada error di console browser

### **Kalau Ada Error:**
1. Cek console browser (F12)
2. Cek terminal VSCode
3. Baca pesan error
4. Lihat troubleshooting di `QUICK_SETUP.md`

---

## 🎉 SELAMAT!

Dashboard ArsFonee sudah siap digunakan di local development!

**Next Steps:**
- 🎨 Customize desain sesuai kebutuhan
- 📊 Integrasikan dengan backend/API
- 🚀 Deploy ke hosting (Vercel/Netlify)

---

**Made with ❤️ using Figma Make**
