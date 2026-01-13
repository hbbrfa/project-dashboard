# ⚡ QUICK SETUP - Cara Tercepat!

## 🚀 Setup dalam 5 Menit

### **OPTION A: Copy Manual (Paling Aman)**

#### 1️⃣ Setup Project Baru
```bash
# Buat project baru
npm create vite@latest arsfonee-dashboard -- --template react-ts

# Masuk ke folder
cd arsfonee-dashboard

# Install dependencies
npm install lucide-react recharts motion
npm install tailwindcss@next @tailwindcss/vite@next
npm install
```

#### 2️⃣ Copy File Konfigurasi dari Figma Make

**Copy file ini ke ROOT folder project:**
- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `index.html`
- `.gitignore`
- `README.md`

#### 3️⃣ Copy File Source Code

**Dari Figma Make → ke VSCode:**

**A. File Utama:**
- `main.tsx` → `src/main.tsx`
- `App.tsx` → `src/App.tsx`

**B. Styles:**
- `styles/globals.css` → `src/styles/globals.css` (buat folder `styles` dulu)

**C. Components:**
- Copy folder `components/` lengkap → `src/components/`
  - Semua .tsx files di root components/
  - Semua files di components/ui/
  - Semua files di components/figma/

#### 4️⃣ Jalankan!
```bash
npm run dev
```

Buka: **http://localhost:5173** 🎉

---

## 🎯 OPTION B: Download dari Figma Make (Kalau Ada Fitur Export)

1. Cari tombol **"Download"** atau **"Export"** di Figma Make
2. Download file ZIP
3. Extract ke folder baru
4. Jalankan:
```bash
npm install
npm run dev
```

---

## 📸 Tips Copy dari Tab "Code" Figma Make

### **Cara Efisien Copy Banyak File:**

1. Buka Figma Make → Tab **"Code"**
2. Panel kiri ada **File Explorer**
3. Klik file → Ctrl+A → Ctrl+C
4. Paste ke VSCode file yang sama
5. Repeat untuk semua file

### **Urutan Priority Copy:**

✅ **WAJIB (tanpa ini error):**
1. `vite.config.ts`
2. `tsconfig.json`
3. `package.json`
4. `index.html`
5. `main.tsx`
6. `App.tsx`
7. `styles/globals.css`

✅ **Komponen Utama:**
8. `components/Sidebar.tsx`
9. `components/Header.tsx`
10. `components/LoginPage.tsx`
11. `components/SplashScreen.tsx`

✅ **Halaman-halaman:**
12-18. Semua file halaman (.tsx)

✅ **UI Components:**
19. Semua file di `components/ui/`

✅ **Figma Components:**
20. File di `components/figma/`

---

## 🔥 Pro Tips

### **Tip 1: Copy Folder Sekaligus**
Kalau Figma Make ada fitur copy folder, langsung copy folder `components/` sekaligus!

### **Tip 2: Gunakan Multi-Cursor VSCode**
1. Buka beberapa file sekaligus di VSCode
2. Split editor (Ctrl + \)
3. Copy paste lebih cepat

### **Tip 3: Cek Import Path**
Setelah copy semua, cek apakah ada error import. Biasanya:
- `import ... from './components/...'` ✅
- `import ... from '@/components/...'` ❌ (ganti ke ./)

### **Tip 4: Install Dependencies Dulu**
Sebelum copy files, install dulu:
```bash
npm install lucide-react recharts motion
npm install tailwindcss@next @tailwindcss/vite@next
```

---

## ❗ Kalau Ada Error

### Error: "Cannot find module"
```bash
# Install dependencies yang kurang
npm install <nama-package>
```

### Error: TypeScript errors
```bash
# Restart TypeScript server di VSCode
Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### Error: Vite tidak jalan
```bash
# Hapus cache dan reinstall
rm -rf node_modules package-lock.json .vite
npm install
npm run dev
```

### Error: Tailwind CSS tidak load
Cek file `vite.config.ts` sudah ada:
```ts
import tailwindcss from '@tailwindcss/vite'
```

---

## 📞 Need Help?

### Checklist Debug:
- [ ] Node.js versi 18+ installed?
- [ ] `npm install` sudah dijalankan?
- [ ] File `vite.config.ts` ada tailwindcss plugin?
- [ ] File `main.tsx` import `globals.css`?
- [ ] Semua file components sudah dicopy?
- [ ] Path import pakai `./` bukan `@/`?

### Kalau Semua Sudah Oke:
```bash
npm run dev
```

Dashboard ArsFonee siap digunakan! 🎊

---

## 🎁 Bonus: Build untuk Production

```bash
# Build
npm run build

# Preview hasil build
npm run preview

# Deploy (pilih salah satu):
# - Vercel: vercel --prod
# - Netlify: netlify deploy --prod
# - Manual: upload folder dist/ ke hosting
```

---

**Happy Coding! 🚀**
