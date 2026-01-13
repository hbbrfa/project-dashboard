import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', penjualan: 4000, pendapatan: 2400 },
  { month: 'Feb', penjualan: 3000, pendapatan: 1398 },
  { month: 'Mar', penjualan: 5000, pendapatan: 3800 },
  { month: 'Apr', penjualan: 4500, pendapatan: 3908 },
  { month: 'Mei', penjualan: 6000, pendapatan: 4800 },
  { month: 'Jun', penjualan: 5500, pendapatan: 3800 },
  { month: 'Jul', penjualan: 7000, pendapatan: 5300 },
];

export function SalesChart() {
  return (
    <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl p-6 border border-white/10 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Grafik Penjualan</h3>
          <p className="text-sm text-gray-400 mt-1">Data penjualan 7 bulan terakhir</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
            <span className="text-sm text-gray-400">Penjualan</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-400">Pendapatan</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f1629',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Line
            type="monotone"
            dataKey="penjualan"
            stroke="#14b8a6"
            strokeWidth={3}
            dot={{ fill: '#14b8a6', r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="pendapatan"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ fill: '#3b82f6', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
