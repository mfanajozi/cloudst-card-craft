import { useState, useRef, useEffect } from 'react';
import { Check } from 'lucide-react';
import { COLOR_PRESETS } from '@/utils/constants';

interface ColorPickerSwatchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ColorPickerSwatch({ value, onChange }: ColorPickerSwatchProps) {
  const [open, setOpen] = useState(false);
  const [customColor, setCustomColor] = useState(value);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCustomColor(value);
  }, [value]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={() => setOpen(!open)}
        className={`w-7 h-7 rounded border-2 transition-all ${
          open ? 'border-blue-500 scale-110' : 'border-gray-300 hover:border-gray-400'
        }`}
        style={{ backgroundColor: value }}
      >
      </button>

      {open && (
        <div className="absolute top-9 left-0 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-3 w-48">
          <div className="grid grid-cols-6 gap-1.5 mb-3">
            {COLOR_PRESETS.map((c) => (
              <button
                key={c}
                onClick={() => { onChange(c); setOpen(false); }}
                className={`w-6 h-6 rounded border-2 transition-all hover:scale-110 ${
                  value === c ? 'border-blue-500' : 'border-gray-200'
                }`}
                style={{ backgroundColor: c }}
              >
                {value === c && <Check size={12} className="text-white drop-shadow m-auto" />}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Custom:</span>
            <input
              type="color"
              value={customColor}
              onChange={(e) => { setCustomColor(e.target.value); onChange(e.target.value); }}
              className="w-7 h-7 rounded border border-gray-300 cursor-pointer"
            />
            <input
              type="text"
              value={customColor}
              onChange={(e) => { setCustomColor(e.target.value); onChange(e.target.value); }}
              className="flex-1 text-xs border border-gray-300 rounded px-2 py-1 uppercase"
              maxLength={7}
            />
          </div>
        </div>
      )}
    </div>
  );
}
