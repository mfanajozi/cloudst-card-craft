import { Phone, Smartphone, Mail, Globe, MapPin, UserPlus, Share2, Plus, MessageCircle } from 'lucide-react';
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

export default function EdgeCard({ data }: { data: CardData }) {
  const { personal, contacts, socials, services, whatsapp, theme } = data;
  const enabledSocials = Object.entries(socials).filter(([, v]) => v.enabled);

  const visibleContacts = [
    { key: 'phone', icon: Phone, value: contacts.phone.value, show: contacts.phone.visible },
    { key: 'mobile', icon: Smartphone, value: contacts.mobile.value, show: contacts.mobile.visible },
    { key: 'email', icon: Mail, value: contacts.email.value, show: contacts.email.visible },
    { key: 'website', icon: Globe, value: contacts.website.value, show: contacts.website.visible },
    { key: 'address', icon: MapPin, value: contacts.address.value, show: contacts.address.visible },
  ].filter((c) => c.show && c.value);

  return (
    <div className="w-[390px] bg-white overflow-hidden"
      style={{
        fontFamily: theme.fontFamily === 'georgia' ? 'Georgia, serif' : theme.fontFamily === 'montserrat' ? 'Montserrat, sans-serif' : 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Header Bar */}
      <div className="px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            {personal.companyName?.charAt(0) || 'B'}
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: theme.primaryColor }}>{personal.companyName}</p>
            <p className="text-[11px] text-gray-400">{personal.tagline}</p>
          </div>
        </div>
        <div className="w-14 h-14 rounded-full border-2 border-gray-200 overflow-hidden bg-gray-50">
          {personal.profilePhoto && (
            <img src={personal.profilePhoto} alt="" className="w-full h-full object-cover" />
          )}
        </div>
      </div>

      {/* Social Icons Bar */}
      {enabledSocials.length > 0 && (
        <div className="px-5 py-2.5 flex gap-2.5" style={{ background: theme.primaryColor }}>
          {enabledSocials.map(([platform]) => {
            const Icon = socialIconMap[platform];
            if (!Icon) return null;
            return (
              <Icon key={platform} size={16} className="text-white" />
            );
          })}
        </div>
      )}

      {/* CTA Buttons */}
      <div className="px-5 py-3 flex gap-2">
        <button className="flex-1 bg-gray-100 rounded-md py-2.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold hover:bg-gray-200 transition-colors"
          style={{ color: theme.primaryColor }}>
          <UserPlus size={14} />
          Add To Contact
        </button>
        <button className="flex-1 rounded-md py-2.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-white hover:opacity-90 transition-opacity"
          style={{ background: theme.primaryColor }}>
          <Share2 size={14} />
          Share Contact
        </button>
      </div>

      {/* Contact Rows */}
      {visibleContacts.length > 0 && (
        <div className="px-5 py-3 flex flex-col gap-2">
          {visibleContacts.map((c) => (
            <div key={c.key} className="bg-gray-100 rounded-[10px] px-4 py-3 flex items-center justify-between">
              <c.icon size={18} className="text-gray-400" />
              <span className="text-sm" style={{ color: theme.primaryColor }}>{c.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Services */}
      {services.length > 0 && (
        <div className="px-5 py-3 pb-4">
          <p className="text-lg font-semibold mb-2" style={{ color: theme.primaryColor }}>What We Do</p>
          {services.map((s, i) => (
            <div
              key={s.id}
              className="flex items-center justify-between py-2.5"
              style={{ borderBottom: i < services.length - 1 ? '1px solid #F3F4F6' : 'none' }}
            >
              <span className="text-[13px]" style={{ color: theme.primaryColor }}>{s.name}</span>
              <Plus size={16} className="text-gray-400" />
            </div>
          ))}
        </div>
      )}

      {/* WhatsApp CTA */}
      {whatsapp.enabled && (
        <div className="px-5 pb-5">
          <a
            href={`https://wa.me/${whatsapp.phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-green-500 text-white rounded-[10px] py-3.5 text-center text-sm font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            {whatsapp.buttonText}
          </a>
        </div>
      )}
    </div>
  );
}
