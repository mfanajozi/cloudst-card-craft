import type { CardData, SocialPlatform } from '@/types';

export const DEFAULT_SERVICES = [
  { id: 's1', name: 'Search Engine Optimization (SEO)', description: '' },
  { id: 's2', name: 'On-Page SEO', description: '' },
  { id: 's3', name: 'Off-Page SEO', description: '' },
  { id: 's4', name: 'Local SEO', description: '' },
  { id: 's5', name: 'SEO Audits', description: '' },
  { id: 's6', name: 'Answer Engine Optimisation (AEO)', description: '' },
  { id: 's7', name: 'Generative Engine Optimisation (GEO)', description: '' },
  { id: 's8', name: 'Pay-Per-Click (PPC) Advertising', description: '' },
  { id: 's9', name: 'Google Ads Management', description: '' },
  { id: 's10', name: 'Social Media Advertising', description: '' },
];

export const SOCIAL_PLATFORMS: { id: SocialPlatform; label: string }[] = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'x', label: 'X (Twitter)' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'pinterest', label: 'Pinterest' },
  { id: 'snapchat', label: 'Snapchat' },
];

export const COLOR_PRESETS = [
  '#1A1A2E', '#3B82F6', '#22C55E', '#F59E0B',
  '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4',
  '#64748B', '#374151', '#92400E', '#BE185D',
];

export const BG_PRESETS = [
  { label: 'White', value: '#FFFFFF' },
  { label: 'Light Gray', value: '#F8F9FB' },
  { label: 'Cream', value: '#FFF8F0' },
  { label: 'Soft Blue', value: '#EFF6FF' },
  { label: 'Soft Purple', value: '#F3E8FF' },
  { label: 'Soft Green', value: '#ECFDF5' },
];

export const FONT_OPTIONS = [
  { label: 'Modern (Inter)', value: 'inter' as const },
  { label: 'Classic (Georgia)', value: 'georgia' as const },
  { label: 'Bold (Montserrat)', value: 'montserrat' as const },
];

export const TEMPLATE_CONFIG = {
  apex: {
    name: 'Apex Card',
    defaultPrimaryColor: '#1A1A2E',
    defaultBg: '#FFFFFF',
  },
  horizon: {
    name: 'Horizon Card',
    defaultPrimaryColor: '#FFFFFF',
    defaultBg: '#1A1A2E',
  },
  pure: {
    name: 'Pure Card',
    defaultPrimaryColor: '#1A1A2E',
    defaultBg: '#FFFFFF',
  },
  edge: {
    name: 'Edge Card',
    defaultPrimaryColor: '#1A1A2E',
    defaultBg: '#FFFFFF',
  },
};

export const DEFAULT_CARD_DATA: CardData = {
  template: 'apex',
  personal: {
    fullName: 'Mziyanda Masitla',
    jobTitle: 'Founder & Director',
    companyName: 'BrandName',
    tagline: "Let's Create Impact",
    profilePhoto: null,
    bannerPhoto: null,
  },
  contacts: {
    phone: { value: '+27 11 123 1234', visible: true },
    mobile: { value: '+27 81 123 1234', visible: true },
    email: { value: 'email@email.co.za', visible: true },
    website: { value: 'www.thewebsite.co.za', visible: true },
    address: { value: '123 Main Street, Johannesburg', visible: false },
  },
  socials: {
    facebook: { enabled: true, url: '' },
    instagram: { enabled: true, url: '' },
    x: { enabled: true, url: '' },
    linkedin: { enabled: true, url: '' },
    tiktok: { enabled: true, url: '' },
    youtube: { enabled: false, url: '' },
    pinterest: { enabled: false, url: '' },
    snapchat: { enabled: false, url: '' },
  },
  services: DEFAULT_SERVICES.map((s) => ({ ...s })),
  whatsapp: {
    enabled: true,
    phone: '+27 81 123 1234',
    buttonText: 'Chat on WhatsApp',
  },
  theme: {
    primaryColor: '#1A1A2E',
    cardBackground: '#FFFFFF',
    fontFamily: 'inter',
  },
  analyticsEnabled: false,
};
