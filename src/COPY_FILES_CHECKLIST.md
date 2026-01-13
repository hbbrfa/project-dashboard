# ✅ Checklist Copy Files dari Figma Make ke VSCode

## 📋 STEP BY STEP - Jangan Sampai Kelewat!

### **PERSIAPAN**
- [ ] Buat folder baru: `arsfonee-dashboard`
- [ ] Buka terminal di folder tersebut
- [ ] Jalankan: `npm create vite@latest . -- --template react-ts`
- [ ] Jalankan: `npm install`

---

## 📂 FILE KONFIGURASI (Copy dari Figma Make)

### **Root Folder** (di luar src/)
- [ ] `package.json` ✅
- [ ] `vite.config.ts` ✅
- [ ] `tsconfig.json` ✅
- [ ] `index.html` ✅
- [ ] `.gitignore` ✅
- [ ] `README.md` ✅

---

## 📂 FOLDER `src/` 

### **File Utama src/**
- [ ] `main.tsx` ✅ (copy dari Figma Make)
- [ ] `App.tsx` ✅ (copy dari Figma Make)

### **Folder `src/styles/`**
- [ ] Buat folder `styles/` dulu
- [ ] `styles/globals.css` ✅ (copy dari Figma Make)

---

## 📂 FOLDER `src/components/`

### **File Komponen Utama** (13 files)
- [ ] `Sidebar.tsx` 
- [ ] `Header.tsx`
- [ ] `LoginPage.tsx`
- [ ] `SplashScreen.tsx` ⭐ BARU!
- [ ] `SummaryCards.tsx`
- [ ] `SalesChart.tsx`
- [ ] `OrdersTable.tsx`
- [ ] `ProductPage.tsx`
- [ ] `TransactionPage.tsx`
- [ ] `CustomerPage.tsx`
- [ ] `ReportPage.tsx`
- [ ] `ShippingPage.tsx`
- [ ] `SettingsPage.tsx`

---

## 📂 FOLDER `src/components/ui/`

### **UI Components** (Copy SEMUA files .tsx dari ui/)
- [ ] `accordion.tsx`
- [ ] `alert-dialog.tsx`
- [ ] `alert.tsx`
- [ ] `aspect-ratio.tsx`
- [ ] `avatar.tsx`
- [ ] `badge.tsx`
- [ ] `breadcrumb.tsx`
- [ ] `button.tsx`
- [ ] `calendar.tsx`
- [ ] `card.tsx`
- [ ] `carousel.tsx`
- [ ] `chart.tsx`
- [ ] `checkbox.tsx`
- [ ] `collapsible.tsx`
- [ ] `command.tsx`
- [ ] `context-menu.tsx`
- [ ] `dialog.tsx`
- [ ] `drawer.tsx`
- [ ] `dropdown-menu.tsx`
- [ ] `form.tsx`
- [ ] `hover-card.tsx`
- [ ] `input-otp.tsx`
- [ ] `input.tsx`
- [ ] `label.tsx`
- [ ] `menubar.tsx`
- [ ] `navigation-menu.tsx`
- [ ] `pagination.tsx`
- [ ] `popover.tsx`
- [ ] `progress.tsx`
- [ ] `radio-group.tsx`
- [ ] `resizable.tsx`
- [ ] `scroll-area.tsx`
- [ ] `select.tsx`
- [ ] `separator.tsx`
- [ ] `sheet.tsx`
- [ ] `sidebar.tsx`
- [ ] `skeleton.tsx`
- [ ] `slider.tsx`
- [ ] `sonner.tsx`
- [ ] `switch.tsx`
- [ ] `table.tsx`
- [ ] `tabs.tsx`
- [ ] `textarea.tsx`
- [ ] `toggle-group.tsx`
- [ ] `toggle.tsx`
- [ ] `tooltip.tsx`
- [ ] `use-mobile.ts`
- [ ] `utils.ts`

---

## 📂 FOLDER `src/components/figma/`

### **Figma Components**
- [ ] `ImageWithFallback.tsx`

---

## 🔧 INSTALL DEPENDENCIES

```bash
npm install lucide-react recharts motion
npm install tailwindcss@next @tailwindcss/vite@next
```

---

## ▶️ RUN PROJECT

```bash
npm run dev
```

Buka: **http://localhost:5173**

---

## 🎯 CARA COPY FILE DARI FIGMA MAKE:

### **Method 1: Manual Copy**
1. Buka Figma Make
2. Klik tab **"Code"** (di atas)
3. Klik file yang mau dicopy (contoh: `App.tsx`)
4. **Ctrl+A** (select all)
5. **Ctrl+C** (copy)
6. Buka VSCode
7. Buat/buka file yang sama (contoh: `src/App.tsx`)
8. **Ctrl+V** (paste)
9. **Ctrl+S** (save)
10. Ulangi untuk semua file ✅

### **Method 2: Export All (if available)**
- Cari tombol Download/Export di Figma Make
- Extract ZIP
- Copy semua file sekaligus

---

## ⚠️ PENTING!

- Pastikan **path folder sama persis**: `src/components/ui/button.tsx`
- Jangan lupa **import path** pakai `./` untuk relative
- File `main.tsx` harus import `./styles/globals.css`
- Kalau error "module not found" → cek nama file (case sensitive!)

---

## 🐛 Troubleshooting

### Error setelah copy semua files?

1. **Hapus node_modules dan reinstall:**
```bash
rm -rf node_modules package-lock.json
npm install
```

2. **Install dependencies lagi:**
```bash
npm install lucide-react recharts motion
npm install tailwindcss@next @tailwindcss/vite@next
```

3. **Restart dev server:**
```bash
npm run dev
```

---

## ✨ SELESAI!

Kalau semua sudah dicopy dan npm run dev jalan:
- ✅ Splash screen muncul
- ✅ Login page tampil
- ✅ Dashboard bisa dibuka
- ✅ Semua menu navigasi jalan
- ✅ Logout dengan konfirmasi
- 🎉 **DONE! Dashboard siap dipakai!**
