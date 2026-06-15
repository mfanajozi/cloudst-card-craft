import { Check } from 'lucide-react';
import type { TemplateId } from '@/types';
import { TEMPLATE_CONFIG } from '@/utils/constants';

interface TemplateGalleryProps {
  selected: TemplateId;
  onSelect: (t: TemplateId) => void;
}

const templates: { id: TemplateId; preview: string }[] = [
  { id: 'apex', preview: 'from-blue-400 to-purple-500' },
  { id: 'horizon', preview: 'from-gray-800 to-gray-900' },
  { id: 'pure', preview: 'from-white to-gray-100' },
  { id: 'edge', preview: 'from-gray-700 to-gray-800' },
];

export default function TemplateGallery({ selected, onSelect }: TemplateGalleryProps) {
  return (
    <div className="mb-6">
      <p className="text-sm font-semibold text-gray-800 mb-3">Choose a Template</p>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className={`flex-shrink-0 w-[100px] md:w-[120px] rounded-lg border-2 overflow-hidden cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md relative ${
              selected === t.id ? 'border-blue-500 shadow-md' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className={`h-[140px] md:h-[170px] bg-gradient-to-br ${t.preview} relative`}>
              {/* Mini preview elements */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-2">
                {t.id === 'apex' && (
                  <>
                    <div className="w-full h-8 bg-white/20 rounded-sm mb-2" />
                    <div className="w-10 h-10 rounded-full bg-white/30 border-2 border-white/50 -mt-5 mb-1" />
                    <div className="w-16 h-2 bg-white/30 rounded-full mb-1" />
                    <div className="w-12 h-1.5 bg-white/20 rounded-full mb-2" />
                    <div className="w-full space-y-1">
                      <div className="w-full h-3 bg-white/20 rounded-full" />
                      <div className="w-full h-3 bg-white/20 rounded-full" />
                    </div>
                    <div className="flex gap-1 mt-2">
                      {[1,2,3,4,5].map(i => <div key={i} className="w-4 h-4 rounded-full bg-white/30" />)}
                    </div>
                  </>
                )}
                {t.id === 'horizon' && (
                  <>
                    <div className="flex gap-1 mb-3">
                      {[1,2,3,4,5].map(i => <div key={i} className="w-4 h-4 rounded-full border border-white/40" />)}
                    </div>
                    <div className="w-16 h-3 bg-white/40 rounded-full mb-1" />
                    <div className="w-12 h-2 bg-white/20 rounded-full mb-3" />
                    <div className="w-20 h-5 bg-green-400/60 rounded-md mb-3" />
                    <div className="w-full bg-white/20 rounded-lg p-2">
                      <div className="w-full h-2 bg-white/30 rounded-full mb-1" />
                      <div className="w-full h-2 bg-white/30 rounded-full mb-1" />
                      <div className="w-3/4 h-2 bg-white/30 rounded-full" />
                    </div>
                  </>
                )}
                {t.id === 'pure' && (
                  <>
                    <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-400 to-purple-500 mb-2" />
                    <div className="w-12 h-12 rounded-full border-2 border-gray-300/50 bg-gray-200/30 mb-2" />
                    <div className="w-14 h-2.5 bg-gray-300/50 rounded-full mb-1" />
                    <div className="w-10 h-1.5 bg-gray-300/30 rounded-full mb-2" />
                    <div className="flex gap-2 mb-2">
                      {[1,2,3,4].map(i => <div key={i} className="w-3 h-3 rounded-full bg-gray-300/40" />)}
                    </div>
                    <div className="w-full space-y-1">
                      <div className="w-full h-2 bg-gray-300/30 rounded-full" />
                      <div className="w-full h-2 bg-gray-300/30 rounded-full" />
                    </div>
                  </>
                )}
                {t.id === 'edge' && (
                  <>
                    <div className="flex items-center gap-1 mb-2">
                      <div className="w-4 h-4 rounded bg-gradient-to-br from-blue-400 to-purple-500" />
                      <div className="w-8 h-1.5 bg-white/30 rounded-full" />
                      <div className="w-6 h-6 rounded-full border border-white/30 ml-auto" />
                    </div>
                    <div className="w-full flex gap-1 mb-2">
                      {[1,2,3,4,5].map(i => <div key={i} className="w-3 h-3 rounded bg-white/20" />)}
                    </div>
                    <div className="flex gap-1 mb-2">
                      <div className="flex-1 h-4 bg-white/20 rounded" />
                      <div className="flex-1 h-4 bg-white/30 rounded" />
                    </div>
                    <div className="w-full space-y-1">
                      <div className="w-full h-3 bg-white/20 rounded-md" />
                      <div className="w-full h-3 bg-white/20 rounded-md" />
                    </div>
                    <div className="w-full h-5 bg-green-400/60 rounded-md mt-2" />
                  </>
                )}
              </div>

              {/* Selected checkmark */}
              {selected === t.id && (
                <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check size={12} className="text-white" />
                </div>
              )}

              {/* Hover preview label */}
              {selected !== t.id && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-white text-xs font-medium">Preview</span>
                </div>
              )}
            </div>
            <p className={`text-xs font-semibold text-center py-2 ${selected === t.id ? 'text-blue-600' : 'text-gray-600'}`}>
              {TEMPLATE_CONFIG[t.id].name}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
