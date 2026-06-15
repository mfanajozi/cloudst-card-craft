import { Share2 } from 'lucide-react';
import FormSection from './FormSection';
import ToggleSwitch from '@/components/shared/ToggleSwitch';
import { SOCIAL_PLATFORMS } from '@/utils/constants';
import type { Socials, SocialPlatform } from '@/types';

interface Props {
  socials: Socials;
  onChange: (platform: SocialPlatform, field: 'enabled' | 'url', value: boolean | string) => void;
}

export default function SocialLinksSection({ socials, onChange }: Props) {
  return (
    <FormSection icon={Share2} title="Social Media">
      <div className="grid grid-cols-1 gap-2">
        {SOCIAL_PLATFORMS.map(({ id, label }) => {
          const social = socials[id];
          return (
            <div key={id} className="space-y-1.5">
              <ToggleSwitch
                checked={social.enabled}
                onChange={(v) => onChange(id, 'enabled', v)}
                label={label}
              />
              {social.enabled && (
                <input
                  type="text"
                  placeholder="@username or URL"
                  value={social.url}
                  onChange={(e) => onChange(id, 'url', e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors ml-0"
                />
              )}
            </div>
          );
        })}
      </div>
    </FormSection>
  );
}
