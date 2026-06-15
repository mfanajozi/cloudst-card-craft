import { Phone, Smartphone, Mail, Globe, UserPlus, Share2, ChevronDown } from 'lucide-react';
import { Facebook, Instagram, Twitter, Linkedin, Music2, Youtube, PinIcon, Ghost } from 'lucide-react';
import type { CardData } from '@/types';

const socialIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  facebook: Facebook,
  instagram: Instagram,
  x: Twitter,
  linkedin: Linkedin,
  tiktok: Music2,
  youtube: Youtube,
  pinterest: PinIcon,
  snapchat: Ghost,
};

export default function ApexCard({ data }: { data: CardData }) {
  const { personal, contacts, socials, services, theme } = data;
  const fontClass = theme.fontFamily === 'georgia' ? 'font-serif' : theme.fontFamily === 'montserrat' ? 'font-sans' : 'font-sans';

  const enabledSocials = Object.entries(socials).filter(([, v]) => v.enabled);
  const visibleContacts = [
    { key: 'phone', icon: Phone, value: contacts.phone.value, show: contacts.phone.visible },
    { key: 'mobile', icon: Smartphone, value: contacts.mobile.value, show: contacts.mobile.visible },
    { key: 'email', icon: Mail, value: contacts.email.value, show: contacts.email.visible },
    { key: 'website', icon: Globe, value: contacts.website.value, show: contacts.website.visible },
  ].filter((c) => c.show && c.value);

  return (
    <div className={`w-[390px] bg-white overflow-hidden ${fontClass}`} style={{ fontFamily: theme.fontFamily === 'georgia' ? 'Georgia, serif' : theme.fontFamily === 'montserrat' ? 'Montserrat, sans-serif' : 'Inter, system-ui, sans-serif' }}>
      {/* Banner */}
      <div className="relative">
        <div
          className="w-full h-[180px] bg-cover bg-center"
          style={{
            backgroundImage: personal.bannerPhoto
              ? `url(${personal.bannerPhoto})`
              : 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
          }}
        />
        {/* Company Logo */}
        <div
          className="absolute -bottom-10 right-[30px] w-20 h-20 rounded-full border-4 border-white shadow-md flex items-center justify-center overflow-hidden"
          style={{ background: personal.profilePhoto ? 'transparent' : 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)' }}
        >
          {personal.profilePhoto ? (
            <img src={personal.profilePhoto} alt="" className="w-full h-full object-cover" />
          ) : (
            <span className="text-white font-bold text-xl">{personal.companyName?.charAt(0) || 'B'}</span>
          )}
        </div>
      </div>

      {/* Name & Title */}
      <div className="px-5 pt-4">
        <h1 className="text-2xl font-bold" style={{ color: theme.primaryColor }}>{personal.fullName}</h1>
        <p className="text-sm text-gray-500 mt-0.5">{personal.jobTitle}</p>
      </div>

      {/* Contact Rows */}
      {visibleContacts.length > 0 && (
        <div className="px-5 py-4 flex flex-col gap-2.5">
          {visibleContacts.map((c) => (
            <div key={c.key} className="bg-gray-50 rounded-full px-4 py-2.5 flex items-center justify-between">
              <c.icon size={18} className="text-gray-400" />
              <span className="text-sm" style={{ color: theme.primaryColor }}>{c.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Social Icons */}
      {enabledSocials.length > 0 && (
        <div className="px-5 py-3 flex gap-2.5 justify-center">
          {enabledSocials.map(([platform]) => {
            const Icon = socialIconMap[platform] || Globe;
            return (
              <a
                key={platform}
                href={socials[platform as keyof typeof socials]?.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:opacity-80"
                style={{ background: theme.primaryColor }}
              >
                <Icon size={16} className="text-white" />
              </a>
            );
          })}
        </div>
      )}

      {/* Services */}
      {services.length > 0 && (
        <div className="px-5 py-4">
          <p className="text-[11px] font-bold tracking-[0.08em] mb-2" style={{ color: theme.primaryColor }}>WHAT WE DO</p>
          {services.map((s, i) => (
            <div
              key={s.id}
              className="flex items-center justify-between py-2.5"
              style={{ borderBottom: i < services.length - 1 ? '1px solid #F3F4F6' : 'none' }}
            >
              <span className="text-[13px]" style={{ color: theme.primaryColor }}>{s.name}</span>
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          ))}
        </div>
      )}

      {/* Bottom CTAs */}
      <div className="px-5 pt-4 pb-5 border-t border-gray-100 mt-2 flex gap-3">
        <button className="flex-1 bg-white border border-gray-200 rounded-[10px] py-3 flex flex-col items-center gap-1 hover:bg-gray-50 transition-colors">
          <UserPlus size={16} style={{ color: theme.primaryColor }} />
          <span className="text-[11px] font-semibold uppercase" style={{ color: theme.primaryColor }}>Add to Contact</span>
        </button>
        <button className="flex-1 bg-white border border-gray-200 rounded-[10px] py-3 flex flex-col items-center gap-1 hover:bg-gray-50 transition-colors">
          <Share2 size={16} style={{ color: theme.primaryColor }} />
          <span className="text-[11px] font-semibold uppercase" style={{ color: theme.primaryColor }}>Share Contact</span>
        </button>
      </div>
    </div>
  );
}
