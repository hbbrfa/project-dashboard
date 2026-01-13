# 📱 ArsFonee - Admin Dashboard

Dashboard admin penjualan smartphone dengan tema gelap dan gradient teal/blue yang modern.

## ✨ Fitur

- 🎨 **Dark Theme** dengan gradient teal/blue yang elegan
- 📊 **7 Halaman Lengkap**: Dashboard, Produk, Transaksi, Customer, Laporan, Pengiriman, Pengaturan
- 🔐 **Login Page** dengan animasi splash screen
- 📈 **Charts & Analytics** menggunakan Recharts
- 🔔 **Notifikasi Real-time** dengan dropdown interaktif
- 👤 **Profile Menu** dengan konfirmasi logout
- 📱 **Responsive Design** untuk desktop (1440px)
- ✨ **Smooth Animations** menggunakan Motion (Framer Motion)

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x atau lebih baru
- npm atau yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Struktur Project

```
src/
├── components/
│   ├── ui/              # Komponen UI reusable
│   ├── figma/           # Komponen dari Figma
│   ├── Sidebar.tsx      # Navigasi sidebar
│   ├── Header.tsx       # Header dengan notif & profile
│   ├── LoginPage.tsx    # Halaman login
│   ├── SplashScreen.tsx # Splash screen dengan animasi
│   └── ...              # Komponen halaman lainnya
├── styles/
│   └── globals.css      # Global styles & Tailwind
├── App.tsx              # Main application component
└── main.tsx             # Entry point
```

## 🎨 Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS v4** - Styling
- **Motion** - Animations
- **Recharts** - Data visualization
- **Lucide React** - Icons

## 📊 Halaman Dashboard

1. **Dashboard** - Overview penjualan, grafik, dan pesanan terbaru
2. **Produk** - Daftar produk dengan stok dan harga
3. **Transaksi** - History transaksi penjualan
4. **Customer** - Data pelanggan
5. **Laporan** - Laporan penjualan & analitik
6. **Pengiriman** - Status pengiriman pesanan
7. **Pengaturan** - Konfigurasi dashboard

## 🔑 Login Credentials (Demo)

```
Username: admin
Password: admin123
```

## 🎯 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 📝 License

Private - ArsFonee Internal Use Only

## 👨‍💻 Developer

Dashboard ini dibuat menggunakan Figma Make untuk ArsFonee.

---

Made with ❤️ for ArsFonee
