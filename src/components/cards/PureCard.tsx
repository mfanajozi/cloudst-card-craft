import { Phone, Smartphone, Mail, Globe, User, UserPlus, Share2, MoreVertical } from 'lucide-react';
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

export default function PureCard({ data }: { data: CardData }) {
  const { personal, contacts, socials, services, theme } = data;
  const enabledSocials = Object.entries(socials).filter(([, v]) => v.enabled);

  const visibleContacts = [
    { key: 'phone', icon: Phone, value: contacts.phone.value, show: contacts.phone.visible },
    { key: 'mobile', icon: Smartphone, value: contacts.mobile.value, show: contacts.mobile.visible },
    { key: 'email', icon: Mail, value: contacts.email.value, show: contacts.email.visible },
    { key: 'website', icon: Globe, value: contacts.website.value, show: contacts.website.visible },
    { key: 'address', icon: Globe, value: contacts.address.value, show: contacts.address.visible },
  ].filter((c) => c.show && c.value);

  return (
    <div className="w-[390px] bg-white overflow-hidden"
      style={{
        fontFamily: theme.fontFamily === 'georgia' ? 'Georgia, serif' : theme.fontFamily === 'montserrat' ? 'Montserrat, sans-serif' : 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Top Logo */}
      <div className="text-center pt-4">
        <div className="inline-flex items-center justify-center w-[60px] h-[60px] rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-lg">
          {personal.companyName?.charAt(0) || 'B'}
        </div>
      </div>

      {/* Profile Photo */}
      <div className="text-center mt-4">
        <div className="w-[140px] h-[140px] rounded-full border-[3px] border-gray-200 mx-auto overflow-hidden bg-gray-50 flex items-center justify-center">
          {personal.profilePhoto ? (
            <img src={personal.profilePhoto} alt="" className="w-full h-full object-cover" />
          ) : (
            <User size={60} className="text-gray-300" />
          )}
        </div>
      </div>

      {/* Name & Title */}
      <div className="px-5 pt-4 pb-3 text-center">
        <h1 className="text-2xl font-bold" style={{ color: theme.primaryColor }}>{personal.fullName}</h1>
        <p className="text-sm text-gray-500 mt-0.5">{personal.jobTitle}</p>
      </div>

      {/* Contact Info */}
      {visibleContacts.length > 0 && (
        <div className="px-5 py-2">
          {visibleContacts.map((c) => (
            <div key={c.key} className="flex items-center gap-2 py-1">
              <c.icon size={16} className="text-gray-400" />
              <span className="text-[13px]" style={{ color: theme.primaryColor }}>{c.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Social Icons */}
      {enabledSocials.length > 0 && (
        <div className="px-5 py-3 flex gap-4 justify-center">
          {enabledSocials.map(([platform]) => {
            const Icon = socialIconMap[platform];
            if (!Icon) return null;
            const url = socials[platform as keyof typeof socials]?.url || '#';
            const href = url.startsWith('http') ? url : `https://${url}`;
            return (
              <a
                key={platform}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-colors"
              >
                <Icon size={20} />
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
              <MoreVertical size={14} className="text-gray-400" />
            </div>
          ))}
        </div>
      )}

      {/* Bottom CTAs */}
      <div className="px-5 pt-4 pb-5 border-t border-gray-100 mt-2 flex gap-4">
        <button className="flex-1 border-[1.5px] rounded-full py-3 flex flex-col items-center gap-1 transition-colors hover:bg-gray-50"
          style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>
          <UserPlus size={16} />
          <span className="text-[11px] font-semibold">Add To Contact</span>
        </button>
        <button className="flex-1 border-[1.5px] rounded-full py-3 flex flex-col items-center gap-1 transition-colors hover:bg-gray-50"
          style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>
          <Share2 size={16} />
          <span className="text-[11px] font-semibold">Share Contact</span>
        </button>
      </div>
    </div>
  );
}
