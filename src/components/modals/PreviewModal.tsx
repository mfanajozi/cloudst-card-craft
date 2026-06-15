import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import CardRenderer from '@/components/cards/CardRenderer';
import type { CardData } from '@/types';

interface Props {
  data: CardData;
  onClose: () => void;
}

export default function PreviewModal({ data, onClose }: Props) {
  const deviceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#F0F0F0] flex items-center justify-center">
      {/* Top Bar */}
      <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-6">
        <span className="text-sm font-medium text-gray-500">Mobile Preview</span>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
          aria-label="Close"
        >
          <X size={20} className="text-gray-600" />
        </button>
      </div>

      {/* Device Frame */}
      <div
        ref={deviceRef}
        className="w-[320px] h-[680px] md:w-[375px] md:h-[760px] rounded-[32px] shadow-2xl overflow-hidden bg-white animate-in slide-in-from-bottom-8 duration-500"
        style={{
          animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          border: '8px solid #1A1A2E',
        }}
      >
        <div className="w-full h-full overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
          <CardRenderer data={data} />
        </div>
      </div>
    </div>
  );
}
