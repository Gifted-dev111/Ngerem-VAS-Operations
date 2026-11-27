import { Users, Hash, MessageSquare, Music } from 'lucide-react';

export default function KpiCards({ logs }) {
  const uniqueSPs = new Set(logs.map((item) => item.spName.trim().toLowerCase())).size;
  const ussdCount = logs.filter((item) => item.serviceType === 'USSD').length;
  const smsCount = logs.filter((item) => item.serviceType === 'Bulk SMS').length;
  const rbtCount = logs.filter((item) => item.serviceType === 'Ring Back Tone').length;

  const cards = [
    {
      title: 'Active SPs',
      value: uniqueSPs,
      subtitle: `${logs.filter((l) => l.status === 'Active').length} active services`,
      icon: Users,
      accent: 'text-emerald-400 bg-emerald-500/10',
    },
    {
      title: 'USSD Services',
      value: ussdCount,
      subtitle: '145,200 sessions today',
      icon: Hash,
      accent: 'text-blue-400 bg-blue-500/10',
    },
    {
      title: 'Bulk SMS Accounts',
      value: smsCount,
      subtitle: '8.7M messages delivered',
      icon: MessageSquare,
      accent: 'text-teal-400 bg-teal-500/10',
    },
    {
      title: 'Active RBT Tunes',
      value: rbtCount,
      subtitle: '6,400 active subscribers',
      icon: Music,
      accent: 'text-purple-400 bg-purple-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-start justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-400">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-2">{card.value}</p>
              <p className="text-xs text-slate-500 mt-1">{card.subtitle}</p>
            </div>
            <div className={`p-2.5 rounded-lg ${card.accent}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}