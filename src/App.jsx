import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ServiceProviders from './components/ServiceProviders';
import LogNewService from './components/LogNewService';
import KpiCards from './components/KpiCards';
import ServiceTable from './components/ServiceTable';
import { initialServiceLogs } from './data/mockServices';

export default function App() {
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('ngerem_vas_logs');
    return saved ? JSON.parse(saved) : initialServiceLogs;
  });

  const [activeTab, setActiveTab] = useState('Overview');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('ngerem_vas_logs', JSON.stringify(logs));
  }, [logs]);

  const handleAddService = (newLog) => {
    setLogs((prev) => [newLog, ...prev]);
  };

  const handleToggleStatus = (id) => {
    setLogs((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'Active' ? 'Pending' : 'Active',
            }
          : item
      )
    );
  };

  const filteredLogs = logs.filter((item) => {
    const matchesTab =
      activeTab === 'Overview' ||
      item.serviceType === activeTab;

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.spName.toLowerCase().includes(query) ||
      item.identifier.toLowerCase().includes(query) ||
      item.operator.toLowerCase().includes(query);

    return matchesTab && matchesSearch;
  });

  const pageTitles = {
    'Service Providers': 'Service Providers',
    'Log New SP': 'Log New SP',
    USSD: 'USSD Service',
    'Bulk SMS': 'Bulk SMS Service',
    'Ring Back Tone': 'Ring Back Tone Service',
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <header className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {pageTitles[activeTab] || 'Service Provider Management Dashboard'}
            </h1>
          </div>
        </header>

        {activeTab === 'Log New SP' ? (
          <LogNewService logs={logs} onAddService={handleAddService} />
        ) : activeTab === 'Service Providers' ? (
          <ServiceProviders
            logs={logs}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onToggleStatus={handleToggleStatus}
          />
        ) : (
          <>
            <KpiCards logs={logs} />

            <div className="mt-6">
              <ServiceTable
                logs={filteredLogs}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onToggleStatus={handleToggleStatus}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}