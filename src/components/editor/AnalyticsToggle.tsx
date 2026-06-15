import { BarChart3 } from 'lucide-react';
import ToggleSwitch from '@/components/shared/ToggleSwitch';

interface Props {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

export default function AnalyticsToggle({ enabled, onChange }: Props) {
  return (
    <div className="mt-4">
      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3">
        <BarChart3 size={20} className="text-blue-500 flex-shrink-0" />
        <span className="text-sm text-gray-800 flex-1">Enable Click Analytics</span>
        <ToggleSwitch checked={enabled} onChange={onChange} />
      </div>
      {enabled && (
        <p className="text-xs text-gray-400 mt-1.5 ml-1">
          Track how many times your card link is clicked
        </p>
      )}
    </div>
  );
}
