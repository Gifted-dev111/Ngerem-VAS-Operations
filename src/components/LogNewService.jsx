import ProviderStats from './ProviderStats';
import LogServiceForm from './LogServiceForm';

export default function LogNewService({ logs, onAddService }) {
  return (
    <div className="space-y-5">
      <ProviderStats logs={logs} />
      <LogServiceForm onAddService={onAddService} />
    </div>
  );
}
