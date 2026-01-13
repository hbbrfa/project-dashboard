import { Search, Plus, Eye, X, User, Mail, Phone, ShoppingBag, TrendingUp, MapPin } from 'lucide-react';
import { useState } from 'react';

const initialCustomers = [
  {
    id: 'CST001',
    name: 'Ahmad Santoso',
    email: 'ahmad.santoso@email.com',
    phone: '0812-3456-7890',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat',
    totalTransactions: 5,
    totalSpending: 45500000,
    lastPurchase: '2026-01-06',
    status: 'Active',
  },
  {
    id: 'CST002',
    name: 'Siti Nurhaliza',
    email: 'siti.nurhaliza@email.com',
    phone: '0813-4567-8901',
    address: 'Jl. Gatot Subroto No. 45, Jakarta Selatan',
    totalTransactions: 3,
    totalSpending: 12300000,
    lastPurchase: '2026-01-06',
    status: 'Active',
  },
  {
    id: 'CST003',
    name: 'Budi Prasetyo',
    email: 'budi.prasetyo@email.com',
    phone: '0814-5678-9012',
    address: 'Jl. Thamrin No. 67, Jakarta Pusat',
    totalTransactions: 8,
    totalSpending: 78900000,
    lastPurchase: '2026-01-05',
    status: 'Active',
  },
  {
    id: 'CST004',
    name: 'Dewi Lestari',
    email: 'dewi.lestari@email.com',
    phone: '0815-6789-0123',
    address: 'Jl. Merdeka No. 89, Bandung',
    totalTransactions: 2,
    totalSpending: 23500000,
    lastPurchase: '2026-01-05',
    status: 'Active',
  },
  {
    id: 'CST005',
    name: 'Eko Wijaya',
    email: 'eko.wijaya@email.com',
    phone: '0816-7890-1234',
    address: 'Jl. Asia Afrika No. 12, Bandung',
    totalTransactions: 4,
    totalSpending: 18200000,
    lastPurchase: '2026-01-05',
    status: 'Active',
  },
  {
    id: 'CST006',
    name: 'Farah Amalia',
    email: 'farah.amalia@email.com',
    phone: '0817-8901-2345',
    address: 'Jl. Diponegoro No. 34, Surabaya',
    totalTransactions: 6,
    totalSpending: 52400000,
    lastPurchase: '2026-01-04',
    status: 'Active',
  },
  {
    id: 'CST007',
    name: 'Hendra Gunawan',
    email: 'hendra.gunawan@email.com',
    phone: '0818-9012-3456',
    address: 'Jl. Pemuda No. 56, Surabaya',
    totalTransactions: 1,
    totalSpending: 43998000,
    lastPurchase: '2026-01-04',
    status: 'Active',
  },
  {
    id: 'CST008',
    name: 'Indah Permatasari',
    email: 'indah.permata@email.com',
    phone: '0819-0123-4567',
    address: 'Jl. Pahlawan No. 78, Semarang',
    totalTransactions: 1,
    totalSpending: 1599000,
    lastPurchase: '2026-01-03',
    status: 'Inactive',
  },
];

export function CustomerPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState(initialCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<typeof initialCustomers[0] | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  // Filter customers
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery);
    return matchesSearch;
  });

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  const handleAddCustomer = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Mohon isi semua field!');
      return;
    }

    const newCustomer = {
      id: `CST${String(customers.length + 1).padStart(3, '0')}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      totalTransactions: 0,
      totalSpending: 0,
      lastPurchase: '-',
      status: 'Active',
    };

    setCustomers([...customers, newCustomer]);
    setShowAddModal(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama, email, atau no telepon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-96 pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Summary Stats */}
          <div className="flex items-center gap-6 mr-4">
            <div className="text-right">
              <p className="text-xs text-gray-400">Total Customer</p>
              <p className="text-lg font-bold text-white">{filteredCustomers.length}</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Customer Aktif</p>
              <p className="text-lg font-bold text-teal-400">
                {filteredCustomers.filter(c => c.status === 'Active').length}
              </p>
            </div>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-teal-500/20 transition-all"
          >
            <Plus className="w-5 h-5" />
            <span className="text-sm font-semibold">Tambah Customer</span>
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">ID</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Nama Customer</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Email</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">No Telepon</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Total Transaksi</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Total Belanja</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm">{customer.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {customer.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                          </span>
                        </div>
                        <span className="text-white font-medium">{customer.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm">{customer.email}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm">{customer.phone}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white font-semibold">{customer.totalTransactions}x</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white font-semibold">{formatCurrency(customer.totalSpending)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${
                        customer.status === 'Active' 
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                      }`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="text-sm font-medium">Detail</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-gray-500" />
                      </div>
                      <h3 className="text-white font-semibold mb-2">Customer tidak ditemukan</h3>
                      <p className="text-gray-400 text-sm">Coba ubah kata kunci pencarian</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Customer Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-2xl shadow-2xl w-full max-w-4xl">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <h2 className="text-base font-semibold text-white">Detail Customer</h2>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              {/* Customer Profile */}
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {selectedCustomer.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-0.5">{selectedCustomer.name}</h3>
                  <span className={`inline-block px-2 py-0.5 text-xs font-semibold rounded-full border ${
                    selectedCustomer.status === 'Active' 
                      ? 'bg-green-500/20 text-green-400 border-green-500/30'
                      : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                  }`}>
                    {selectedCustomer.status}
                  </span>
                </div>
              </div>

              {/* Contact Info & Stats Combined */}
              <div className="grid grid-cols-3 gap-3">
                {/* Row 1 - Contact Info */}
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                  <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                    <Mail className="w-3.5 h-3.5" />
                    <p className="text-xs">Email</p>
                  </div>
                  <p className="text-white text-xs font-medium">{selectedCustomer.email}</p>
                </div>
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                  <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                    <Phone className="w-3.5 h-3.5" />
                    <p className="text-xs">No Telepon</p>
                  </div>
                  <p className="text-white text-xs font-medium">{selectedCustomer.phone}</p>
                </div>
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                  <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                    <User className="w-3.5 h-3.5" />
                    <p className="text-xs">ID Customer</p>
                  </div>
                  <p className="text-white text-xs font-medium">{selectedCustomer.id}</p>
                </div>
                
                {/* Row 2 - Address & Purchase */}
                <div className="col-span-2 p-2.5 bg-white/5 border border-white/10 rounded-lg">
                  <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <p className="text-xs">Alamat</p>
                  </div>
                  <p className="text-white text-xs font-medium">{selectedCustomer.address}</p>
                </div>
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                  <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <p className="text-xs">Pembelian Terakhir</p>
                  </div>
                  <p className="text-white text-xs font-medium">{selectedCustomer.lastPurchase}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-xl">
                  <div className="flex items-center gap-1.5 text-teal-400 mb-1">
                    <ShoppingBag className="w-4 h-4" />
                    <p className="text-xs font-medium">Total Transaksi</p>
                  </div>
                  <p className="text-xl font-bold text-white">{selectedCustomer.totalTransactions}</p>
                  <p className="text-xs text-gray-400">Transaksi selesai</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl">
                  <div className="flex items-center gap-1.5 text-blue-400 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <p className="text-xs font-medium">Total Belanja</p>
                  </div>
                  <p className="text-base font-bold text-white">{formatCurrency(selectedCustomer.totalSpending)}</p>
                  <p className="text-xs text-gray-400">Total nilai pembelian</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 px-5 py-3 border-t border-white/10">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="flex-1 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-sm rounded-lg transition-all"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-semibold text-white">Tambah Customer Baru</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nama Lengkap <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: Ahmad Santoso"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contoh@email.com"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  No Telepon <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="0812-3456-7890"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Alamat <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Contoh: Jl. Sudirman No. 123, Jakarta Pusat"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-white/10">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 rounded-lg transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleAddCustomer}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-teal-500/20 transition-all"
              >
                Tambah Customer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}