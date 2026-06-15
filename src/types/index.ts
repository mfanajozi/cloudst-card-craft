export type TemplateId = 'apex' | 'horizon' | 'pure' | 'edge';

export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'x'
  | 'linkedin'
  | 'tiktok'
  | 'youtube'
  | 'pinterest'
  | 'snapchat';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  companyName: string;
  tagline: string;
  profilePhoto: string | null;
  bannerPhoto: string | null;
}

export interface ContactField {
  value: string;
  visible: boolean;
}

export interface Contacts {
  phone: ContactField;
  mobile: ContactField;
  email: ContactField;
  website: ContactField;
  address: ContactField;
}

export interface SocialLink {
  enabled: boolean;
  url: string;
}

export type Socials = Record<SocialPlatform, SocialLink>;

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

export interface WhatsAppConfig {
  enabled: boolean;
  phone: string;
  buttonText: string;
}

export interface ThemeConfig {
  primaryColor: string;
  cardBackground: string;
  fontFamily: 'inter' | 'georgia' | 'montserrat';
}

export interface CardData {
  template: TemplateId;
  personal: PersonalInfo;
  contacts: Contacts;
  socials: Socials;
  services: ServiceItem[];
  whatsapp: WhatsAppConfig;
  theme: ThemeConfig;
  analyticsEnabled: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
