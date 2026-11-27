import {
  LayoutGrid,
  Users,
  Hash,
  MessageSquare,
  Music,
  PlusCircle,
  LogOut,
} from "lucide-react";

const navItems = [
  { id: "Overview", label: "Overview", icon: LayoutGrid },
  { id: "Log New SP", label: "Log New SP", icon: PlusCircle },
  { id: "Service Providers", label: "Service Providers", icon: Users },
  { id: "USSD", label: "USSD Services", icon: Hash },
  { id: "Bulk SMS", label: "Bulk SMS", icon: MessageSquare },
  { id: "Ring Back Tone", label: "Ring Back Tones", icon: Music },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col justify-between min-h-screen">
      <div>
        <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800">
          <div>
            <span className="text-lg font-bold tracking-tight text-white">
              Ngerem VAS Operations
            </span>
            <p className="text-[11px] text-slate-400 leading-none">
              SDP Operations Console
            </p>
          </div>
        </div>

        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && item.id !== "USSD";

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600/15 text-blue-400 border border-blue-500/30"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 m-4">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
