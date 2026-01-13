import { User, Bell, Palette, Info, Save } from 'lucide-react';
import { useState } from 'react';

export function SettingsPage() {
  const [profileData, setProfileData] = useState({
    name: 'Admin',
    email: 'admin@arsfonee.com',
    phone: '0812-3456-7890',
  });

  const [notifications, setNotifications] = useState({
    emailNotif: true,
    orderNotif: true,
    stockNotif: false,
  });

  const [theme, setTheme] = useState('dark');

  const handleSaveProfile = () => {
    alert('Profil berhasil disimpan!');
  };

  return (
    <div className="space-y-6">
      {/* Profile Settings */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-gradient-to-r from-teal-500/10 to-blue-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Profil Admin</h2>
              <p className="text-sm text-gray-400">Kelola informasi profil Anda</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-lg">{profileData.name}</p>
              <p className="text-gray-400 text-sm">{profileData.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                No Telepon
              </label>
              <input
                type="tel"
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleSaveProfile}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-teal-500/20 transition-all"
            >
              <Save className="w-4 h-4" />
              Simpan Profil
            </button>
          </div>
        </div>
      </div>

      {/* Notifications Settings */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-gradient-to-r from-teal-500/10 to-blue-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Notifikasi</h2>
              <p className="text-sm text-gray-400">Atur preferensi notifikasi Anda</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all">
            <div>
              <p className="text-white font-medium">Notifikasi Email</p>
              <p className="text-sm text-gray-400">Terima notifikasi melalui email</p>
            </div>
            <button
              onClick={() => setNotifications({ ...notifications, emailNotif: !notifications.emailNotif })}
              className={`relative w-14 h-7 rounded-full transition-all ${
                notifications.emailNotif ? 'bg-gradient-to-r from-teal-500 to-blue-500' : 'bg-white/10'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                  notifications.emailNotif ? 'right-1' : 'left-1'
                }`}
              ></div>
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all">
            <div>
              <p className="text-white font-medium">Notifikasi Pesanan</p>
              <p className="text-sm text-gray-400">Terima notifikasi pesanan baru</p>
            </div>
            <button
              onClick={() => setNotifications({ ...notifications, orderNotif: !notifications.orderNotif })}
              className={`relative w-14 h-7 rounded-full transition-all ${
                notifications.orderNotif ? 'bg-gradient-to-r from-teal-500 to-blue-500' : 'bg-white/10'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                  notifications.orderNotif ? 'right-1' : 'left-1'
                }`}
              ></div>
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all">
            <div>
              <p className="text-white font-medium">Notifikasi Stok</p>
              <p className="text-sm text-gray-400">Terima peringatan stok menipis</p>
            </div>
            <button
              onClick={() => setNotifications({ ...notifications, stockNotif: !notifications.stockNotif })}
              className={`relative w-14 h-7 rounded-full transition-all ${
                notifications.stockNotif ? 'bg-gradient-to-r from-teal-500 to-blue-500' : 'bg-white/10'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                  notifications.stockNotif ? 'right-1' : 'left-1'
                }`}
              ></div>
            </button>
          </div>
        </div>
      </div>

      {/* Theme Settings */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-gradient-to-r from-teal-500/10 to-blue-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center">
              <Palette className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Tampilan</h2>
              <p className="text-sm text-gray-400">Pilih tema tampilan dashboard</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setTheme('dark')}
              className={`p-4 border rounded-lg transition-all ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-teal-500/20 to-blue-500/20 border-teal-500/50'
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="w-full h-20 bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-lg mb-3"></div>
              <p className="text-white font-medium text-center">Dark Mode</p>
              <p className="text-xs text-gray-400 text-center mt-1">Tema Gelap</p>
            </button>

            <button
              onClick={() => setTheme('light')}
              className={`p-4 border rounded-lg transition-all opacity-50 cursor-not-allowed ${
                theme === 'light'
                  ? 'bg-gradient-to-br from-teal-500/20 to-blue-500/20 border-teal-500/50'
                  : 'bg-white/5 border-white/10'
              }`}
              disabled
            >
              <div className="w-full h-20 bg-gradient-to-br from-gray-100 to-white rounded-lg mb-3"></div>
              <p className="text-white font-medium text-center">Light Mode</p>
              <p className="text-xs text-gray-400 text-center mt-1">Segera Hadir</p>
            </button>
          </div>
        </div>
      </div>

      {/* App Info */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-gradient-to-r from-teal-500/10 to-blue-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center">
              <Info className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Informasi Aplikasi</h2>
              <p className="text-sm text-gray-400">Detail tentang aplikasi ini</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-3">
          <div className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg">
            <span className="text-gray-400 text-sm">Nama Aplikasi</span>
            <span className="text-white font-medium">ArsFonee Dashboard</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg">
            <span className="text-gray-400 text-sm">Versi</span>
            <span className="text-white font-medium">1.0.0</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg">
            <span className="text-gray-400 text-sm">Terakhir Update</span>
            <span className="text-white font-medium">6 Januari 2026</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg">
            <span className="text-gray-400 text-sm">Developer</span>
            <span className="text-white font-medium">ArsFonee Team</span>
          </div>
        </div>
      </div>
    </div>
  );
}
