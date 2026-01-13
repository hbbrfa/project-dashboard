import { TrendingUp, ShoppingBag, Users, DollarSign } from 'lucide-react';

const cards = [
  {
    title: 'Total Penjualan',
    value: 'Rp 125.4M',
    change: '+12.5%',
    positive: true,
    icon: TrendingUp,
    gradient: 'from-teal-500 to-emerald-500',
  },
  {
    title: 'Total Order',
    value: '1,284',
    change: '+8.2%',
    positive: true,
    icon: ShoppingBag,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Total Customer',
    value: '892',
    change: '+4.3%',
    positive: true,
    icon: Users,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Pendapatan',
    value: 'Rp 89.2M',
    change: '+15.8%',
    positive: true,
    icon: DollarSign,
    gradient: 'from-orange-500 to-red-500',
  },
];

export function SummaryCards() {
  return (
    <div className="grid grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl p-6 border border-white/10 shadow-xl hover:shadow-2xl hover:border-white/20 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 bg-gradient-to-br ${card.gradient} rounded-lg shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  card.positive
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                {card.change}
              </span>
            </div>
            <h3 className="text-gray-400 text-sm mb-2">{card.title}</h3>
            <p className="text-2xl font-bold text-white">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
}
