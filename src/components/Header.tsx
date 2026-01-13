import { Search, Bell, User, LogOut, ChevronDown, Package, TrendingUp, Truck, AlertCircle } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export function Header({ currentPage, onLogout }: { currentPage: string; onLogout?: () => void }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Dummy notification data
  const notifications = [
    {
      id: 1,
      type: 'order',
      icon: Package,
      title: 'Pesanan Baru',
      message: 'Pesanan #TRX-0012 dari Budi Santoso',
      time: '5 menit lalu',
      unread: true,
    },
    {
      id: 2,
      type: 'stock',
      icon: AlertCircle,
      title: 'Stok Menipis',
      message: 'iPhone 15 Pro Max tersisa 2 unit',
      time: '1 jam lalu',
      unread: true,
    },
    {
      id: 3,
      type: 'shipping',
      icon: Truck,
      title: 'Pengiriman Selesai',
      message: 'Pesanan #TRX-0010 telah sampai',
      time: '2 jam lalu',
      unread: false,
    },
    {
      id: 4,
      type: 'revenue',
      icon: TrendingUp,
      title: 'Target Tercapai',
      message: 'Penjualan bulan ini mencapai target',
      time: '5 jam lalu',
      unread: false,
    },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-20 bg-gradient-to-r from-[#0f1629] to-[#0a0f1e] border-b border-white/5 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-white">{currentPage}</h2>
        <p className="text-sm text-gray-400 mt-1">Semangat masih banyak yang perlu kamu pikirkan!!</p>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setShowNotifMenu(!showNotifMenu)}
            className="relative p-2.5 bg-white/5 hover:bg-white/10 rounded-lg transition-all"
          >
            <Bell className="w-5 h-5 text-gray-300" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-teal-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifMenu && (
            <div className="absolute right-0 mt-2 w-96 bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 animate-fadeIn">
              {/* Header */}
              <div className="p-4 border-b border-white/10 bg-gradient-to-r from-teal-500/10 to-blue-500/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-teal-400" />
                    <h3 className="text-white font-semibold">Notifikasi</h3>
                  </div>
                  {unreadCount > 0 && (
                    <span className="px-2 py-1 bg-teal-500/20 text-teal-400 text-xs font-semibold rounded-full border border-teal-500/30">
                      {unreadCount} Baru
                    </span>
                  )}
                </div>
              </div>

              {/* Notification List */}
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notif) => (
                  <button
                    key={notif.id}
                    onClick={() => setShowNotifMenu(false)}
                    className={`w-full p-4 flex items-start gap-3 border-b border-white/5 hover:bg-white/5 transition-all ${
                      notif.unread ? 'bg-teal-500/5' : ''
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      notif.type === 'order' ? 'bg-blue-500/20 text-blue-400' :
                      notif.type === 'stock' ? 'bg-orange-500/20 text-orange-400' :
                      notif.type === 'shipping' ? 'bg-green-500/20 text-green-400' :
                      'bg-teal-500/20 text-teal-400'
                    }`}>
                      <notif.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-white font-medium text-sm">{notif.title}</p>
                        {notif.unread && (
                          <span className="w-2 h-2 bg-teal-500 rounded-full flex-shrink-0 mt-1"></span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-1">{notif.message}</p>
                      <p className="text-gray-500 text-xs">{notif.time}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Footer */}
              {unreadCount > 0 && (
                <div className="p-3 border-t border-white/10 bg-white/5">
                  <button 
                    onClick={() => setShowNotifMenu(false)}
                    className="w-full py-2 text-center text-teal-400 hover:text-teal-300 text-sm font-medium transition-colors"
                  >
                    Tandai Semua Dibaca
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Profile Dropdown */}
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 pl-3 pr-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-white font-medium">Admin</span>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 animate-fadeIn">
              {/* Profile Info */}
              <div className="p-4 border-b border-white/10 bg-gradient-to-r from-teal-500/10 to-blue-500/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Admin</p>
                    <p className="text-xs text-gray-400">admin@arsfonee.com</p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2">
                <button 
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-300 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all group"
                  onClick={() => {
                    setShowProfileMenu(false);
                    setShowLogoutConfirm(true);
                  }}
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  <span className="text-sm font-medium">Keluar</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] animate-fadeIn">
          <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-2xl shadow-2xl p-6 w-full max-w-md mx-4 animate-scaleIn">
            {/* Icon */}
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogOut className="w-8 h-8 text-red-400" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-white text-center mb-2">
              Konfirmasi Keluar
            </h3>

            {/* Message */}
            <p className="text-gray-400 text-center mb-6">
              Apakah kamu yakin ingin keluar dari dashboard admin ArsFonee?
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl font-medium transition-all"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  setShowLogoutConfirm(false);
                  onLogout?.();
                }}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-red-500/20"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </header>
  );
}