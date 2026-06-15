import { Phone, Smartphone, Mail, Globe, MapPin } from 'lucide-react';
import FormSection from './FormSection';
import ToggleSwitch from '@/components/shared/ToggleSwitch';
import type { Contacts } from '@/types';

interface Props {
  contacts: Contacts;
  onChange: (key: keyof Contacts, field: 'value' | 'visible', value: string | boolean) => void;
}

const fields: { key: keyof Contacts; icon: typeof Phone; placeholder: string }[] = [
  { key: 'phone', icon: Phone, placeholder: '+27 11 123 1234' },
  { key: 'mobile', icon: Smartphone, placeholder: '+27 81 123 1234' },
  { key: 'email', icon: Mail, placeholder: 'email@email.co.za' },
  { key: 'website', icon: Globe, placeholder: 'www.thewebsite.co.za' },
  { key: 'address', icon: MapPin, placeholder: '123 Main Street, Johannesburg' },
];

export default function ContactDetailsSection({ contacts, onChange }: Props) {
  return (
    <FormSection icon={Phone} title="Contact Details">
      <div className="space-y-3">
        {fields.map(({ key, icon: Icon, placeholder }) => (
          <div key={key} className="flex items-center gap-2">
            <Icon size={18} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder={placeholder}
              value={contacts[key].value}
              onChange={(e) => onChange(key, 'value', e.target.value)}
              className="flex-1 text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
            />
            <ToggleSwitch
              checked={contacts[key].visible}
              onChange={(v) => onChange(key, 'visible', v)}
            />
          </div>
        ))}
      </div>
    </FormSection>
  );
}
