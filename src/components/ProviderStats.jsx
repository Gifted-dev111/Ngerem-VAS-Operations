function Stat({ label, value }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs text-slate-400 mt-0.5">{label}</p>
    </div>
  );
}

export default function ProviderStats({ logs }) {
  const providerCount = new Set(
    logs.map((log) => log.spName.trim().toLowerCase())
  ).size;
  const activeCount = logs.filter((log) => log.status === 'Active').length;
  const pendingCount = logs.length - activeCount;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <Stat label="Service Providers" value={providerCount} />
      <Stat label="Services Rendered" value={logs.length} />
      <Stat label="Active Services" value={activeCount} />
      <Stat label="Pending Services" value={pendingCount} />
    </div>
  );
}
