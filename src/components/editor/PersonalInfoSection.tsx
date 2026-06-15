import { User } from 'lucide-react';
import FormSection from './FormSection';
import ImageUploader from '@/components/shared/ImageUploader';
import type { PersonalInfo } from '@/types';

interface Props {
  personal: PersonalInfo;
  onChange: (updates: Partial<PersonalInfo>) => void;
}

export default function PersonalInfoSection({ personal, onChange }: Props) {
  return (
    <FormSection icon={User} title="Personal Information" defaultOpen={true}>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Full Name"
          value={personal.fullName}
          onChange={(e) => onChange({ fullName: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
        />
        <input
          type="text"
          placeholder="Job Title"
          value={personal.jobTitle}
          onChange={(e) => onChange({ jobTitle: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
        />
        <input
          type="text"
          placeholder="Company Name"
          value={personal.companyName}
          onChange={(e) => onChange({ companyName: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
        />
        <input
          type="text"
          placeholder="Tagline"
          value={personal.tagline}
          onChange={(e) => onChange({ tagline: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
        />
        <div className="flex gap-3">
          <ImageUploader
            value={personal.profilePhoto}
            onChange={(v) => onChange({ profilePhoto: v })}
            aspectRatio="square"
            label="Profile Photo"
          />
          <ImageUploader
            value={personal.bannerPhoto}
            onChange={(v) => onChange({ bannerPhoto: v })}
            aspectRatio="wide"
            label="Banner Photo"
          />
        </div>
      </div>
    </FormSection>
  );
}
