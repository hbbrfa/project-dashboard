const orders = [
  {
    id: 'ORD-001',
    customer: 'Budi Santoso',
    tanggal: '05 Jan 2026',
    total: 'Rp 2.450.000',
    status: 'Selesai',
  },
  {
    id: 'ORD-002',
    customer: 'Siti Rahma',
    tanggal: '05 Jan 2026',
    total: 'Rp 1.200.000',
    status: 'Proses',
  },
  {
    id: 'ORD-003',
    customer: 'Ahmad Yani',
    tanggal: '04 Jan 2026',
    total: 'Rp 3.750.000',
    status: 'Selesai',
  },
  {
    id: 'ORD-004',
    customer: 'Dewi Lestari',
    tanggal: '04 Jan 2026',
    total: 'Rp 890.000',
    status: 'Pending',
  },
  {
    id: 'ORD-005',
    customer: 'Rudi Hartono',
    tanggal: '03 Jan 2026',
    total: 'Rp 4.200.000',
    status: 'Selesai',
  },
  {
    id: 'ORD-006',
    customer: 'Lia Permata',
    tanggal: '03 Jan 2026',
    total: 'Rp 1.580.000',
    status: 'Proses',
  },
];

export function OrdersTable() {
  return (
    <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl p-6 border border-white/10 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Transaksi Terbaru</h3>
          <p className="text-sm text-gray-400 mt-1">Daftar order terbaru dari customer</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-teal-500/20 transition-all">
          Lihat Semua
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                ID Order
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                Customer
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                Tanggal
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                Total
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-white/5 hover:bg-white/5 transition-all"
              >
                <td className="py-4 px-4 text-sm text-white font-medium">{order.id}</td>
                <td className="py-4 px-4 text-sm text-gray-300">{order.customer}</td>
                <td className="py-4 px-4 text-sm text-gray-400">{order.tanggal}</td>
                <td className="py-4 px-4 text-sm text-white font-semibold">{order.total}</td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      order.status === 'Selesai'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : order.status === 'Proses'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-orange-500/20 text-orange-400'
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
