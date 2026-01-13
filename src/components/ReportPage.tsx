import { Calendar, Download, TrendingUp, TrendingDown, ShoppingBag, DollarSign, Users, Package } from 'lucide-react';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const salesData = [
  { month: 'Jan', revenue: 125000000, transactions: 45 },
  { month: 'Feb', revenue: 138000000, transactions: 52 },
  { month: 'Mar', revenue: 165000000, transactions: 61 },
  { month: 'Apr', revenue: 142000000, transactions: 48 },
  { month: 'Mei', revenue: 178000000, transactions: 68 },
  { month: 'Jun', revenue: 195000000, transactions: 72 },
];

const categoryData = [
  { name: 'Smartphone', value: 42, revenue: 450000000, color: '#14b8a6' },
  { name: 'Laptop', value: 28, revenue: 380000000, color: '#3b82f6' },
  { name: 'Aksesoris', value: 18, revenue: 95000000, color: '#8b5cf6' },
  { name: 'Tablet', value: 12, revenue: 180000000, color: '#ec4899' },
];

const topProducts = [
  { name: 'iPhone', sales: 45, revenue: 450000000, growth: 12.5 },
  { name: 'Samsung', sales: 38, revenue: 280000000, growth: 8.3 },
  { name: 'MacBook', sales: 32, revenue: 320000000, growth: -2.1 },
  { name: 'iPad', sales: 28, revenue: 210000000, growth: 15.7 },
  { name: 'Sony', sales: 24, revenue: 168000000, growth: 5.4 },
];

export function ReportPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('Bulan Ini');

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  const totalRevenue = salesData.reduce((sum, item) => sum + item.revenue, 0);
  const totalTransactions = salesData.reduce((sum, item) => sum + item.transactions, 0);
  const avgOrderValue = totalRevenue / totalTransactions;

  return (
    <div className="space-y-6">
      {/* Header with Period Filter */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Laporan Penjualan</h2>
          <p className="text-gray-400 text-sm">Analisis performa bisnis dan tren penjualan</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg">
            <Calendar className="w-5 h-5 text-gray-400" />
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-transparent text-white text-sm font-medium focus:outline-none cursor-pointer"
            >
              <option value="Hari Ini">Hari Ini</option>
              <option value="Minggu Ini">Minggu Ini</option>
              <option value="Bulan Ini">Bulan Ini</option>
              <option value="3 Bulan">3 Bulan Terakhir</option>
              <option value="6 Bulan">6 Bulan Terakhir</option>
              <option value="Tahun Ini">Tahun Ini</option>
            </select>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-teal-500/20 transition-all">
            <Download className="w-5 h-5" />
            <span className="text-sm font-semibold">Export Laporan</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-teal-400" />
            </div>
            <div className="flex items-center gap-1 text-green-400 text-sm font-semibold">
              <TrendingUp className="w-4 h-4" />
              <span>+12.5%</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-1">Total Revenue</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(totalRevenue)}</p>
        </div>

        <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-blue-400" />
            </div>
            <div className="flex items-center gap-1 text-green-400 text-sm font-semibold">
              <TrendingUp className="w-4 h-4" />
              <span>+8.3%</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-1">Total Transaksi</p>
          <p className="text-2xl font-bold text-white">{totalTransactions}</p>
        </div>

        <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500/20 to-orange-500/20 border border-pink-500/30 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-pink-400" />
            </div>
            <div className="flex items-center gap-1 text-green-400 text-sm font-semibold">
              <TrendingUp className="w-4 h-4" />
              <span>+18.2%</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-1">Customer Baru</p>
          <p className="text-2xl font-bold text-white">128</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-1">Tren Revenue</h3>
            <p className="text-sm text-gray-400">Revenue per bulan (6 bulan terakhir)</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} tickFormatter={(value) => `${value / 1000000}M`} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0f1629', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff'
                }}
                formatter={(value: number) => formatCurrency(value)}
              />
              <Bar dataKey="revenue" fill="url(#colorRevenue)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-1">Distribusi Kategori</h3>
            <p className="text-sm text-gray-400">Persentase penjualan per kategori produk</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} (${value}%)`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0f1629', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff'
                }}
                formatter={(value: number, name: string, props: any) => [
                  `${value}% (${formatCurrency(props.payload.revenue)})`,
                  name
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Products Table */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Produk Terlaris</h3>
              <p className="text-sm text-gray-400">Top 5 produk dengan penjualan tertinggi</p>
            </div>
            <Package className="w-6 h-6 text-teal-400" />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Rank</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Nama Produk</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Total Terjual</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Total Revenue</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Growth</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      index === 0 ? 'bg-gradient-to-br from-yellow-500/30 to-orange-500/30 text-yellow-400 border border-yellow-500/50' :
                      index === 1 ? 'bg-gradient-to-br from-gray-400/30 to-gray-500/30 text-gray-300 border border-gray-400/50' :
                      index === 2 ? 'bg-gradient-to-br from-orange-700/30 to-orange-800/30 text-orange-400 border border-orange-700/50' :
                      'bg-white/5 text-gray-400'
                    }`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-white font-medium">{product.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-white font-semibold">{product.sales} unit</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-white font-semibold">{formatCurrency(product.revenue)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-1 ${product.growth >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {product.growth >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span className="font-semibold text-sm">{product.growth >= 0 ? '+' : ''}{product.growth}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Insights */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-teal-500/10 to-blue-500/10 border border-teal-500/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-teal-400" />
            </div>
            <h4 className="text-white font-semibold">Performa Terbaik</h4>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Kategori <span className="text-teal-400 font-semibold">Smartphone</span> mencatat penjualan tertinggi dengan kontribusi 42% dari total revenue.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-blue-400" />
            </div>
            <h4 className="text-white font-semibold">Tren Positif</h4>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Transaksi meningkat <span className="text-blue-400 font-semibold">8.3%</span> dibanding periode sebelumnya dengan 346 transaksi berhasil.
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <h4 className="text-white font-semibold">Customer Growth</h4>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Pertumbuhan customer baru naik <span className="text-purple-400 font-semibold">18.2%</span> dengan 128 registrasi di periode ini.
          </p>
        </div>
      </div>
    </div>
  );
}