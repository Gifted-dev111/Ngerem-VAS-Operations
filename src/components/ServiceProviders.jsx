import { useMemo } from 'react';
import { Building2, Search } from 'lucide-react';
import ProviderStats from './ProviderStats';

const serviceBadgeStyle =
  'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';

export default function ServiceProviders({
  logs,
  searchQuery,
  setSearchQuery,
  onToggleStatus,
}) {
  const providers = useMemo(() => {
    const grouped = new Map();

    logs.forEach((log) => {
      const key = log.spName.trim().toLowerCase();
      if (!grouped.has(key)) {
        grouped.set(key, { name: log.spName.trim(), services: [] });
      }
      grouped.get(key).services.push(log);
    });

    return Array.from(grouped.values());
  }, [logs]);

  const query = searchQuery.trim().toLowerCase();
  const visibleProviders = providers.filter(
    (provider) =>
      !query ||
      provider.name.toLowerCase().includes(query) ||
      provider.services.some((service) =>
        [service.serviceType, service.identifier, service.operator, service.status].some(
          (value) => String(value).toLowerCase().includes(query)
        )
      )
  );

  return (
    <div className="space-y-5">
      <ProviderStats logs={logs} />

      <div className="max-w-4xl space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 max-w-2xl">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search provider, service, shortcode or operator..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {visibleProviders.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl py-10 text-center text-sm text-slate-400">
            No service providers match your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {visibleProviders.map((provider) => {
              const active = provider.services.filter(
                (service) => service.status === 'Active'
              ).length;
              const pending = provider.services.length - active;
              const operators = [
                ...new Set(provider.services.map((service) => service.operator)),
              ];

              return (
                <section
                  key={provider.name.toLowerCase()}
                  className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden"
                >
                  <div className="p-3 border-b border-slate-800 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-white truncate">
                          {provider.name}
                        </h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {provider.services.length} service
                          {provider.services.length === 1 ? '' : 's'} ·{' '}
                          {operators.join(' / ')}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center self-start px-2 py-0.5 rounded-md text-xs font-medium bg-slate-950 border border-slate-800 text-slate-300 shrink-0">
                      {active} active · {pending} pending
                    </span>
                  </div>

                  <div className="divide-y divide-slate-800/80">
                    {provider.services.map((service) => (
                      <div
                        key={service.id}
                        className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${serviceBadgeStyle}`}
                            >
                              {service.serviceType}
                            </span>
                            <span className="font-mono text-xs text-slate-300">
                              {service.identifier}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">
                            {service.operator} · Last logged {service.lastLogged}
                          </p>
                        </div>

                        <button
                          onClick={() => onToggleStatus(service.id)}
                          title="Click to toggle status"
                          className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer self-start sm:self-auto"
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              service.status === 'Active'
                                ? 'bg-emerald-400'
                                : 'bg-amber-400'
                            }`}
                          />
                          <span
                            className={
                              service.status === 'Active'
                                ? 'text-emerald-400'
                                : 'text-amber-400'
                            }
                          >
                            {service.status}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
