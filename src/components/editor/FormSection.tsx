import { useState } from 'react';
import { ChevronDown, type LucideIcon } from 'lucide-react';

interface FormSectionProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function FormSection({ icon: Icon, title, children, defaultOpen = false }: FormSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-1 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
      >
        <Icon size={18} className="text-gray-400 flex-shrink-0" />
        <span className="text-sm font-semibold text-gray-800 flex-1">{title}</span>
        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? '2000px' : '0', opacity: open ? 1 : 0 }}
      >
        <div className="pb-4 px-1 pt-1">
          {children}
        </div>
      </div>
    </div>
  );
}
