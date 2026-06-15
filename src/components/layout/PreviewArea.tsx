import { useRef } from 'react';
import CardRenderer from '@/components/cards/CardRenderer';
import type { CardData } from '@/types';

interface Props {
  data: CardData;
}

export default function PreviewArea({ data }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="ml-0 lg:ml-[400px] h-[calc(100vh-60px)] mt-[60px] flex items-center justify-center p-6 md:p-12 lg:p-20 overflow-auto"
      style={{
        backgroundColor: data.theme.cardBackground,
        backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* Live Preview Label */}
      <div className="absolute top-[68px] left-[408px] z-10 bg-white px-2 py-1 rounded-md shadow-sm text-[11px] text-gray-400 hidden lg:block">
        Live Preview
      </div>

      {/* Card Container */}
      <div
        ref={cardRef}
        className="rounded-[16px] overflow-hidden shadow-2xl transition-shadow duration-300"
        style={{
          boxShadow: '0 24px 60px rgba(0,0,0,0.16)',
          transformOrigin: 'center center',
        }}
      >
        <div id="card-preview">
          <CardRenderer data={data} />
        </div>
      </div>
    </div>
  );
}
