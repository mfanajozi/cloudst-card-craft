import { Palette } from 'lucide-react';
import FormSection from './FormSection';
import ColorPickerSwatch from '@/components/shared/ColorPickerSwatch';
import { BG_PRESETS, FONT_OPTIONS } from '@/utils/constants';
import type { ThemeConfig } from '@/types';

interface Props {
  theme: ThemeConfig;
  onChange: (updates: Partial<ThemeConfig>) => void;
}

export default function ThemeColorsSection({ theme, onChange }: Props) {
  return (
    <FormSection icon={Palette} title="Theme & Colors">
      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-600 mb-2 block">Primary Color</label>
          <ColorPickerSwatch value={theme.primaryColor} onChange={(v) => onChange({ primaryColor: v })} />
        </div>
        <div>
          <label className="text-sm text-gray-600 mb-2 block">Card Background</label>
          <div className="flex flex-wrap gap-2">
            {BG_PRESETS.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => onChange({ cardBackground: value })}
                title={label}
                className={`w-8 h-8 rounded-lg border-2 transition-all hover:scale-110 ${
                  theme.cardBackground === value ? 'border-blue-500' : 'border-gray-200'
                }`}
                style={{ backgroundColor: value }}
              />
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-600 mb-2 block">Font Style</label>
          <select
            value={theme.fontFamily}
            onChange={(e) => onChange({ fontFamily: e.target.value as ThemeConfig['fontFamily'] })}
            className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors bg-white"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>
      </div>
    </FormSection>
  );
}
