import { useState } from 'react';

export default function LogServiceForm({ onAddService }) {
  const [spName, setSpName] = useState('');
  const [serviceType, setServiceType] = useState('USSD');
  const [identifier, setIdentifier] = useState('');
  const [operator, setOperator] = useState('All Networks');
  const [status, setStatus] = useState('Active');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!spName.trim() || !identifier.trim()) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const formattedTime = now.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });

    onAddService({
      id: Date.now(),
      spName: spName.trim(),
      serviceType,
      identifier: identifier.trim(),
      operator,
      status,
      lastLogged: `${formattedDate} ${formattedTime}`,
    });

    setSpName('');
    setIdentifier('');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 h-fit max-w-2xl">
      <h2 className="text-base font-semibold text-white">
        Log New SP Service
      </h2>
      <p className="text-xs text-slate-400 mt-1 mb-4">
        Provision USSD, Bulk SMS, or RBT for a Service Provider
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Service Provider Name
          </label>
          <input
            type="text"
            required
            value={spName}
            onChange={(e) => setSpName(e.target.value)}
            placeholder="e.g. OPay"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Service Type
          </label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            <option value="USSD">USSD</option>
            <option value="Bulk SMS">Bulk SMS</option>
            <option value="Ring Back Tone">Ring Back Tone</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Shortcode
          </label>
          <input
            type="text"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder={
              serviceType === 'USSD'
                ? 'e.g. *955#'
                : serviceType === 'Bulk SMS'
                ? 'e.g. OPAY-NG'
                : 'e.g. RBT-40219'
            }
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Network Operator
            </label>
            <select
              value={operator}
              onChange={(e) => setOperator(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="All Networks">All Networks</option>
              <option value="MTN Nigeria">MTN Nigeria</option>
              <option value="Airtel Nigeria">Airtel Nigeria</option>
              <option value="GLO">GLO</option>
              <option value="T2Mobile">T2Mobile</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Initial Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-2/3 mx-auto mt-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-xs py-2 px-3 rounded-lg transition-colors flex items-center justify-center cursor-pointer"
        >
          Add Service Log
        </button>
      </form>
    </div>
  );
}