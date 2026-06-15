import { MessageCircle } from 'lucide-react';
import FormSection from './FormSection';
import ToggleSwitch from '@/components/shared/ToggleSwitch';
import type { WhatsAppConfig } from '@/types';

interface Props {
  whatsapp: WhatsAppConfig;
  onChange: (updates: Partial<WhatsAppConfig>) => void;
}

export default function WhatsAppCTASection({ whatsapp, onChange }: Props) {
  return (
    <FormSection icon={MessageCircle} title="WhatsApp Button">
      <div className="space-y-3">
        <ToggleSwitch
          checked={whatsapp.enabled}
          onChange={(v) => onChange({ enabled: v })}
          label="Enable WhatsApp CTA"
        />
        {whatsapp.enabled && (
          <>
            <input
              type="text"
              placeholder="+27 81 123 1234"
              value={whatsapp.phone}
              onChange={(e) => onChange({ phone: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
            />
            <input
              type="text"
              placeholder="Button text"
              value={whatsapp.buttonText}
              onChange={(e) => onChange({ buttonText: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
            />
          </>
        )}
      </div>
    </FormSection>
  );
}
