import { Search, Filter, Eye, X, Calendar, User, Package } from 'lucide-react';
import { useState } from 'react';

const initialTransactions = [
  {
    id: 'TRX001',
    date: '2026-01-06',
    time: '10:30',
    customer: 'Ahmad Santoso',
    products: [
      { name: 'iPhone', qty: 1, price: 21999000 }
    ],
    total: 21999000,
    status: 'Selesai',
  },
  {
    id: 'TRX002',
    date: '2026-01-06',
    time: '11:15',
    customer: 'Siti Nurhaliza',
    products: [
      { name: 'Logitech', qty: 2, price: 1599000 },
      { name: 'Keychron', qty: 1, price: 1899000 }
    ],
    total: 5097000,
    status: 'Pending',
  },
  {
    id: 'TRX003',
    date: '2026-01-05',
    time: '14:20',
    customer: 'Budi Prasetyo',
    products: [
      { name: 'MacBook', qty: 1, price: 34999000 }
    ],
    total: 34999000,
    status: 'Selesai',
  },
  {
    id: 'TRX004',
    date: '2026-01-05',
    time: '15:45',
    customer: 'Dewi Lestari',
    products: [
      { name: 'Samsung', qty: 1, price: 19999000 }
    ],
    total: 19999000,
    status: 'Dibatalkan',
  },
  {
    id: 'TRX005',
    date: '2026-01-05',
    time: '16:30',
    customer: 'Eko Wijaya',
    products: [
      { name: 'Razer', qty: 3, price: 899000 },
      { name: 'Corsair', qty: 1, price: 2499000 }
    ],
    total: 5196000,
    status: 'Pending',
  },
  {
    id: 'TRX006',
    date: '2026-01-04',
    time: '09:00',
    customer: 'Farah Amalia',
    products: [
      { name: 'ASUS', qty: 1, price: 28999000 }
    ],
    total: 28999000,
    status: 'Selesai',
  },
  {
    id: 'TRX007',
    date: '2026-01-04',
    time: '13:25',
    customer: 'Hendra Gunawan',
    products: [
      { name: 'iPhone', qty: 2, price: 21999000 }
    ],
    total: 43998000,
    status: 'Selesai',
  },
  {
    id: 'TRX008',
    date: '2026-01-03',
    time: '10:10',
    customer: 'Indah Permatasari',
    products: [
      { name: 'Logitech', qty: 1, price: 1599000 }
    ],
    total: 1599000,
    status: 'Dibatalkan',
  },
];

const statusOptions = ['Semua', 'Pending', 'Selesai', 'Dibatalkan'];

export function TransactionPage() {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [transactions, setTransactions] = useState(initialTransactions);
  const [selectedTransaction, setSelectedTransaction] = useState<typeof initialTransactions[0] | null>(null);

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesStatus = selectedStatus === 'Semua' || transaction.status === selectedStatus;
    const matchesSearch = 
      transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Dibatalkan':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  const handleStatusChange = (transactionId: string, newStatus: string) => {
    setTransactions(transactions.map(trx => 
      trx.id === transactionId ? { ...trx, status: newStatus } : trx
    ));
    if (selectedTransaction?.id === transactionId) {
      setSelectedTransaction({ ...selectedTransaction, status: newStatus });
    }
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
              placeholder="Cari ID atau nama customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-96 pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>
          <div className="relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg transition-all ${
                showFilter
                  ? 'bg-teal-500/20 border-teal-500/50 text-teal-400'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter Status</span>
              {selectedStatus !== 'Semua' && (
                <span className="ml-1 px-2 py-0.5 bg-teal-500 text-white text-xs rounded-full">
                  1
                </span>
              )}
            </button>
            
            {/* Filter Dropdown */}
            {showFilter && (
              <div className="absolute top-full mt-2 left-0 w-56 bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl shadow-2xl p-4 z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Filter Status</h3>
                  <button
                    onClick={() => setShowFilter(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setSelectedStatus(status);
                        setShowFilter(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                        selectedStatus === status
                          ? 'bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-400 font-semibold'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                {selectedStatus !== 'Semua' && (
                  <button
                    onClick={() => setSelectedStatus('Semua')}
                    className="w-full mt-4 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm font-medium rounded-lg transition-all"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        
        {/* Summary Stats */}
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs text-gray-400">Total Transaksi</p>
            <p className="text-lg font-bold text-white">{filteredTransactions.length}</p>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Total Pendapatan</p>
            <p className="text-lg font-bold text-teal-400">
              {formatCurrency(filteredTransactions.reduce((sum, trx) => sum + trx.total, 0))}
            </p>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {selectedStatus !== 'Semua' && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Filter aktif:</span>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-500/20 border border-teal-500/30 rounded-lg">
            <span className="text-sm text-teal-400 font-medium">{selectedStatus}</span>
            <button
              onClick={() => setSelectedStatus('Semua')}
              className="text-teal-400 hover:text-teal-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">ID Transaksi</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Tanggal & Waktu</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Customer</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Produk</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Total</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-white font-semibold">{transaction.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <p className="text-white text-sm">{transaction.date}</p>
                        <p className="text-gray-400 text-xs">{transaction.time}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white">{transaction.customer}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm">
                        {transaction.products.map(p => p.name).join(', ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white font-semibold">{formatCurrency(transaction.total)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedTransaction(transaction)}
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
                      <h3 className="text-white font-semibold mb-2">Transaksi tidak ditemukan</h3>
                      <p className="text-gray-400 text-sm">Coba ubah filter atau kata kunci pencarian</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Transaction Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-[#0f1629]/90 backdrop-blur-sm">
              <h2 className="text-xl font-semibold text-white">Detail Transaksi</h2>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Transaction Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-gray-400">ID Transaksi</p>
                  <p className="text-white font-semibold">{selectedTransaction.id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-400">Status</p>
                  <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(selectedTransaction.status)}`}>
                    {selectedTransaction.status}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <p className="text-sm">Tanggal & Waktu</p>
                  </div>
                  <p className="text-white">{selectedTransaction.date} - {selectedTransaction.time}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-400">
                    <User className="w-4 h-4" />
                    <p className="text-sm">Customer</p>
                  </div>
                  <p className="text-white">{selectedTransaction.customer}</p>
                </div>
              </div>

              {/* Products List */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Package className="w-5 h-5 text-teal-400" />
                  <h3 className="text-white font-semibold">Produk yang Dibeli</h3>
                </div>
                <div className="space-y-3">
                  {selectedTransaction.products.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
                      <div className="flex-1">
                        <p className="text-white font-medium">{product.name}</p>
                        <p className="text-gray-400 text-sm mt-1">
                          {formatCurrency(product.price)} x {product.qty}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-teal-400 font-semibold">
                          {formatCurrency(product.price * product.qty)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-white">Total Pembayaran</p>
                  <p className="text-2xl font-bold text-teal-400">
                    {formatCurrency(selectedTransaction.total)}
                  </p>
                </div>
              </div>

              {/* Status Actions */}
              {selectedTransaction.status === 'Pending' && (
                <div className="border-t border-white/10 pt-4">
                  <p className="text-sm text-gray-400 mb-3">Update Status Transaksi</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleStatusChange(selectedTransaction.id, 'Selesai')}
                      className="flex-1 px-4 py-2.5 bg-green-500/20 hover:bg-green-500/30 text-green-400 font-semibold rounded-lg border border-green-500/30 transition-all"
                    >
                      Tandai Selesai
                    </button>
                    <button
                      onClick={() => handleStatusChange(selectedTransaction.id, 'Dibatalkan')}
                      className="flex-1 px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 font-semibold rounded-lg border border-red-500/30 transition-all"
                    >
                      Batalkan
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}