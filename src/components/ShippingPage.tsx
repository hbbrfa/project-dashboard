import { Search, Truck, Eye, Package, Clock, CheckCircle, XCircle, MapPin } from 'lucide-react';
import { useState } from 'react';

const initialShipments = [
  {
    id: 'SHP001',
    orderId: 'ORD001',
    customer: 'Ahmad Santoso',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat',
    courier: 'JNE',
    trackingNumber: 'JNE1234567890',
    status: 'Terkirim',
    shippedDate: '2026-01-05',
    deliveredDate: '2026-01-06',
    product: 'iPhone 15 Pro Max',
  },
  {
    id: 'SHP002',
    orderId: 'ORD002',
    customer: 'Siti Nurhaliza',
    address: 'Jl. Gatot Subroto No. 45, Jakarta Selatan',
    courier: 'SiCepat',
    trackingNumber: 'SCP9876543210',
    status: 'Dalam Perjalanan',
    shippedDate: '2026-01-05',
    deliveredDate: '-',
    product: 'Samsung Galaxy S24 Ultra, Galaxy Buds Pro',
  },
  {
    id: 'SHP003',
    orderId: 'ORD003',
    customer: 'Budi Prasetyo',
    address: 'Jl. Thamrin No. 67, Jakarta Pusat',
    courier: 'J&T',
    trackingNumber: 'JT1122334455',
    status: 'Dikirim',
    shippedDate: '2026-01-06',
    deliveredDate: '-',
    product: 'MacBook Pro M3',
  },
  {
    id: 'SHP004',
    orderId: 'ORD004',
    customer: 'Dewi Lestari',
    address: 'Jl. Merdeka No. 89, Bandung',
    courier: 'Ninja Xpress',
    trackingNumber: 'NJX5544332211',
    status: 'Diproses',
    shippedDate: '-',
    deliveredDate: '-',
    product: 'iPad Air, Apple Pencil',
  },
  {
    id: 'SHP005',
    orderId: 'ORD005',
    customer: 'Eko Wijaya',
    address: 'Jl. Asia Afrika No. 12, Bandung',
    courier: 'JNE',
    trackingNumber: 'JNE9988776655',
    status: 'Terkirim',
    shippedDate: '2026-01-04',
    deliveredDate: '2026-01-05',
    product: 'Sony WH-1000XM5',
  },
  {
    id: 'SHP006',
    orderId: 'ORD006',
    customer: 'Farah Amalia',
    address: 'Jl. Diponegoro No. 34, Surabaya',
    courier: 'SiCepat',
    trackingNumber: 'SCP1231231234',
    status: 'Dalam Perjalanan',
    shippedDate: '2026-01-05',
    deliveredDate: '-',
    product: 'Logitech MX Master, Keychron K2',
  },
  {
    id: 'SHP007',
    orderId: 'ORD007',
    customer: 'Hendra Gunawan',
    address: 'Jl. Pemuda No. 56, Surabaya',
    courier: 'J&T',
    trackingNumber: 'JT4564564567',
    status: 'Dibatalkan',
    shippedDate: '-',
    deliveredDate: '-',
    product: 'Dell XPS 15',
  },
  {
    id: 'SHP008',
    orderId: 'ORD008',
    customer: 'Indah Permatasari',
    address: 'Jl. Pahlawan No. 78, Semarang',
    courier: 'JNE',
    trackingNumber: 'JNE7897897890',
    status: 'Dikirim',
    shippedDate: '2026-01-06',
    deliveredDate: '-',
    product: 'AirPods Pro',
  },
];

const statusOptions = ['Semua Status', 'Diproses', 'Dikirim', 'Dalam Perjalanan', 'Terkirim', 'Dibatalkan'];

export function ShippingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('Semua Status');
  const [shipments, setShipments] = useState(initialShipments);
  const [selectedShipment, setSelectedShipment] = useState<typeof initialShipments[0] | null>(null);

  // Filter shipments
  const filteredShipments = shipments.filter((shipment) => {
    const matchesSearch = 
      shipment.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.orderId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'Semua Status' || shipment.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Terkirim':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Dalam Perjalanan':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Dikirim':
        return 'bg-teal-500/20 text-teal-400 border-teal-500/30';
      case 'Diproses':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Dibatalkan':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Terkirim':
        return <CheckCircle className="w-4 h-4" />;
      case 'Dalam Perjalanan':
        return <Truck className="w-4 h-4" />;
      case 'Dikirim':
        return <Package className="w-4 h-4" />;
      case 'Diproses':
        return <Clock className="w-4 h-4" />;
      case 'Dibatalkan':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getTrackingTimeline = (shipment: typeof initialShipments[0]) => {
    const timeline = [
      { status: 'Diproses', date: shipment.orderId === 'ORD007' ? '-' : '2026-01-04 10:30', active: true },
    ];

    if (shipment.status !== 'Dibatalkan' && shipment.status !== 'Diproses') {
      timeline.push({ status: 'Dikirim', date: shipment.shippedDate + ' 14:20', active: true });
    }

    if (shipment.status === 'Dalam Perjalanan' || shipment.status === 'Terkirim') {
      timeline.push({ status: 'Dalam Perjalanan', date: shipment.shippedDate + ' 18:45', active: true });
    }

    if (shipment.status === 'Terkirim') {
      timeline.push({ status: 'Terkirim', date: shipment.deliveredDate + ' 09:15', active: true });
    }

    if (shipment.status === 'Dibatalkan') {
      timeline.push({ status: 'Dibatalkan', date: '2026-01-04 16:00', active: true });
    }

    return timeline;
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
              placeholder="Cari customer, resi, atau order ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-96 pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            {statusOptions.map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  selectedStatus === status
                    ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg shadow-teal-500/20'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-6 mr-4">
            <div className="text-right">
              <p className="text-xs text-gray-400">Total Pengiriman</p>
              <p className="text-lg font-bold text-white">{filteredShipments.length}</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Dalam Proses</p>
              <p className="text-lg font-bold text-yellow-400">
                {shipments.filter(s => s.status === 'Diproses' || s.status === 'Dikirim' || s.status === 'Dalam Perjalanan').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Shipments Table */}
      <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">ID Pengiriman</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Order ID</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Customer</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Produk</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Kurir</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">No Resi</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredShipments.length > 0 ? (
                filteredShipments.map((shipment) => (
                  <tr key={shipment.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm">{shipment.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white font-medium">{shipment.orderId}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white">{shipment.customer}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm">{shipment.product}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white font-medium">{shipment.courier}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm font-mono">{shipment.trackingNumber}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(shipment.status)}`}>
                        {getStatusIcon(shipment.status)}
                        {shipment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedShipment(shipment)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="text-sm font-medium">Tracking</span>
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
                      <h3 className="text-white font-semibold mb-2">Pengiriman tidak ditemukan</h3>
                      <p className="text-gray-400 text-sm">Coba ubah kata kunci pencarian atau filter</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tracking Detail Modal */}
      {selectedShipment && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-2xl shadow-2xl w-full max-w-4xl">
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Detail Pengiriman</h2>
                  <p className="text-xs text-gray-400">{selectedShipment.id} - {selectedShipment.orderId}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedShipment(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5">
              <div className="grid grid-cols-2 gap-5">
                {/* Left Column - Info */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                      <p className="text-xs text-gray-400 mb-0.5">Customer</p>
                      <p className="text-xs text-white font-medium">{selectedShipment.customer}</p>
                    </div>
                    <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                      <p className="text-xs text-gray-400 mb-0.5">Kurir</p>
                      <p className="text-xs text-white font-medium">{selectedShipment.courier}</p>
                    </div>
                  </div>

                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                    <p className="text-xs text-gray-400 mb-0.5">Produk</p>
                    <p className="text-xs text-white font-medium">{selectedShipment.product}</p>
                  </div>

                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                    <p className="text-xs text-gray-400 mb-0.5">No Resi</p>
                    <p className="text-xs text-white font-medium font-mono">{selectedShipment.trackingNumber}</p>
                  </div>

                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">Alamat Pengiriman</p>
                        <p className="text-xs text-white font-medium">{selectedShipment.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center py-1">
                    <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-full border ${getStatusColor(selectedShipment.status)}`}>
                      {getStatusIcon(selectedShipment.status)}
                      Status: {selectedShipment.status}
                    </span>
                  </div>
                </div>

                {/* Right Column - Timeline */}
                <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-3 text-xs">Riwayat Pengiriman</h3>
                  <div className="space-y-3">
                    {getTrackingTimeline(selectedShipment).map((item, index) => (
                      <div key={index} className="flex gap-2.5">
                        <div className="flex flex-col items-center">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
                            item.active 
                              ? 'bg-gradient-to-br from-teal-500 to-blue-500 border-teal-400' 
                              : 'bg-white/5 border-white/10'
                          }`}>
                            <div className="scale-75">
                              {getStatusIcon(item.status)}
                            </div>
                          </div>
                          {index < getTrackingTimeline(selectedShipment).length - 1 && (
                            <div className={`w-0.5 h-8 ${item.active ? 'bg-teal-500/50' : 'bg-white/10'}`}></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`font-semibold text-xs mb-0.5 ${item.active ? 'text-white' : 'text-gray-500'}`}>
                            {item.status}
                          </p>
                          <p className="text-xs text-gray-400">{item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 p-5 border-t border-white/10">
              <button
                onClick={() => setSelectedShipment(null)}
                className="flex-1 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 rounded-lg transition-all text-sm"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}