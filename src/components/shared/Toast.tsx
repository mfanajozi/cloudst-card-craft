import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import type { ToastItem } from '@/types';

interface ToastProps {
  toasts: ToastItem[];
  onRemove: (id: string) => void;
}

const iconMap = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
};

const colorMap = {
  success: 'text-green-500',
  error: 'text-red-500',
  info: 'text-blue-500',
};

export default function Toast({ toasts, onRemove }: ToastProps) {
  return (
    <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }: { toast: ToastItem; onRemove: (id: string) => void }) {
  const [progress, setProgress] = useState(100);
  const Icon = iconMap[toast.type];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p <= 0) {
          clearInterval(interval);
          return 0;
        }
        return p - 100 / 60;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-80 bg-gray-900 text-white rounded-lg shadow-xl overflow-hidden animate-in slide-in-from-right-4 duration-300">
      <div className="flex items-start gap-3 p-3">
        <Icon size={18} className={`mt-0.5 ${colorMap[toast.type]}`} />
        <p className="text-sm flex-1">{toast.message}</p>
        <button onClick={() => onRemove(toast.id)} className="text-gray-400 hover:text-white">
          <X size={14} />
        </button>
      </div>
      <div className="h-0.5 bg-gray-700">
        <div
          className="h-full bg-blue-500 transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
