import { Globe, UserPlus, Share2, ChevronRight, MessageCircle } from 'lucide-react';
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

export default function HorizonCard({ data }: { data: CardData }) {
  const { personal, socials, services, whatsapp, theme } = data;
  const enabledSocials = Object.entries(socials).filter(([, v]) => v.enabled);

  return (
    <div className="w-[390px] min-h-[700px] relative overflow-hidden"
      style={{
        fontFamily: theme.fontFamily === 'georgia' ? 'Georgia, serif' : theme.fontFamily === 'montserrat' ? 'Montserrat, sans-serif' : 'Inter, system-ui, sans-serif',
        background: personal.bannerPhoto
          ? `url(${personal.bannerPhoto}) center/cover`
          : 'linear-gradient(180deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[rgba(26,26,46,0.6)]" />

      {/* Content */}
      <div className="relative z-10">
        {/* Social Icons */}
        {enabledSocials.length > 0 && (
          <div className="px-5 pt-5 flex gap-3 justify-center">
            {enabledSocials.map(([platform]) => {
              const Icon = socialIconMap[platform] || Globe;
              const url = socials[platform as keyof typeof socials]?.url || '#';
              const href = url.startsWith('http') ? url : `https://${url}`;
              return (
                <a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center text-white hover:bg-white/15 hover:border-white transition-all"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        )}

        {/* Name & Title */}
        <div className="px-5 pt-6 pb-4 text-center">
          <h1 className="text-4xl font-bold text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            {personal.fullName}
          </h1>
          <p className="text-sm text-white/80 mt-1">{personal.jobTitle}</p>
        </div>

        {/* WhatsApp CTA */}
        {whatsapp.enabled && (
          <div className="px-5 pb-5 text-center">
            <a
              href={`https://wa.me/${whatsapp.phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white rounded-[10px] px-7 py-3.5 font-semibold shadow-[0_4px_16px_rgba(34,197,94,0.4)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(34,197,94,0.5)] transition-all"
            >
              <MessageCircle size={18} />
              {whatsapp.buttonText}
            </a>
          </div>
        )}

        {/* Services Card */}
        {services.length > 0 && (
          <div className="mx-4 mb-4 bg-white/[0.92] backdrop-blur-xl rounded-2xl px-5 py-4">
            <p className="text-lg font-semibold mb-2" style={{ color: theme.primaryColor }}>What We Do</p>
            {services.map((s, i) => (
              <div
                key={s.id}
                className="flex items-center justify-between py-2.5"
                style={{ borderBottom: i < services.length - 1 ? '1px solid #F3F4F6' : 'none' }}
              >
                <span className="text-[13px]" style={{ color: theme.primaryColor }}>{s.name}</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>
            ))}
          </div>
        )}

        {/* Bottom Actions */}
        <div className="px-5 pt-4 pb-6 border-t border-white/15 flex items-center gap-4">
          <button className="flex-1 flex flex-col items-center gap-1 py-2.5 text-white/90 hover:text-white transition-colors">
            <UserPlus size={20} />
            <span className="text-[11px] font-semibold uppercase">Add to Contact</span>
          </button>
          <div className="w-px h-10 bg-white/20" />
          <button className="flex-1 flex flex-col items-center gap-1 py-2.5 text-white/90 hover:text-white transition-colors">
            <Share2 size={20} />
            <span className="text-[11px] font-semibold uppercase">Share Contact</span>
          </button>
        </div>
      </div>
    </div>
  );
}
