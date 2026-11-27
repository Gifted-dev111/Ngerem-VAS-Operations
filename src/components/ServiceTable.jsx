import { Search } from 'lucide-react';
import { serviceBadgeStyles, fallbackBadgeStyle } from '../data/serviceBadgeStyles';

export default function ServiceTable({
  logs,
  searchQuery,
  setSearchQuery,
  onToggleStatus,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">
            Service Provider Allocation Ledger
          </h2>
          <p className="text-xs text-slate-400">
            Click a status badge to toggle between Active and Pending
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SP or shortcode..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-400 bg-slate-950/40">
              <th className="py-3.5 px-4">SP Name</th>
              <th className="py-3.5 px-4">Service Type</th>
              <th className="py-3.5 px-4">Shortcode / Sender ID</th>
              <th className="py-3.5 px-4">Operator</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Last Logged</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-sm">
            {logs.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-slate-500">
                  No service logs match your current filter.
                </td>
              </tr>
            ) : (
              logs.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3.5 px-4 font-medium text-slate-100">
                    {row.spName}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${
                        serviceBadgeStyles[row.serviceType] || fallbackBadgeStyle
                      }`}
                    >
                      {row.serviceType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-300">
                    {row.identifier}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 text-xs">
                    {row.operator}
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => onToggleStatus(row.id)}
                      title="Click to toggle status"
                      className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          row.status === 'Active'
                            ? 'bg-emerald-400'
                            : 'bg-amber-400'
                        }`}
                      />
                      <span
                        className={
                          row.status === 'Active'
                            ? 'text-emerald-400'
                            : 'text-amber-400'
                        }
                      >
                        {row.status}
                      </span>
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-400">
                    {row.lastLogged}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}