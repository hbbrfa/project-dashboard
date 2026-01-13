import { LayoutDashboard, Package, ShoppingCart, Users, FileText, Settings, Truck, Smartphone } from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Package, label: 'Produk', active: false },
  { icon: ShoppingCart, label: 'Transaksi', active: false },
  { icon: Users, label: 'Customer', active: false },
  { icon: FileText, label: 'Laporan', active: false },
  { icon: Truck, label: 'Pengiriman', active: false },
  { icon: Settings, label: 'Pengaturan', active: false },
];

export function Sidebar({ currentPage, onNavigate }: { currentPage: string; onNavigate: (page: string) => void }) {
  return (
    <aside className="w-64 bg-gradient-to-b from-[#0f1629] to-[#0a0f1e] border-r border-white/5 flex flex-col">
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          {/* Logo Icon */}
          <div className="relative w-10 h-10 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-blue-500 rounded-lg blur-md opacity-50"></div>
            <div className="relative w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
          </div>
          
          {/* Brand Name */}
          <h1 className="text-xl font-semibold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            ArsFonee
          </h1>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.label;
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-400 shadow-lg shadow-teal-500/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}