import { useState, useCallback } from 'react';
import type { CardData, TemplateId, PersonalInfo, Contacts, Socials, ServiceItem, WhatsAppConfig, ThemeConfig } from '@/types';
import { DEFAULT_CARD_DATA, TEMPLATE_CONFIG } from '@/utils/constants';

export function useCardData() {
  const [data, setData] = useState<CardData>(DEFAULT_CARD_DATA);

  const setTemplate = useCallback((template: TemplateId) => {
    const config = TEMPLATE_CONFIG[template];
    setData((prev) => ({
      ...prev,
      template,
      theme: {
        ...prev.theme,
        primaryColor: config.defaultPrimaryColor,
        cardBackground: config.defaultBg,
      },
    }));
  }, []);

  const setPersonal = useCallback((personal: Partial<PersonalInfo>) => {
    setData((prev) => ({ ...prev, personal: { ...prev.personal, ...personal } }));
  }, []);

  const setContacts = useCallback((contacts: Partial<Contacts>) => {
    setData((prev) => ({ ...prev, contacts: { ...prev.contacts, ...contacts } }));
  }, []);

  const setContactField = useCallback(
    (key: keyof Contacts, field: 'value' | 'visible', value: string | boolean) => {
      setData((prev) => ({
        ...prev,
        contacts: {
          ...prev.contacts,
          [key]: { ...prev.contacts[key], [field]: value },
        },
      }));
    },
    []
  );

  const setSocials = useCallback((socials: Partial<Socials>) => {
    setData((prev) => ({ ...prev, socials: { ...prev.socials, ...socials } }));
  }, []);

  const setSocialField = useCallback(
    (platform: keyof Socials, field: 'enabled' | 'url', value: boolean | string) => {
      setData((prev) => ({
        ...prev,
        socials: {
          ...prev.socials,
          [platform]: { ...prev.socials[platform], [field]: value },
        },
      }));
    },
    []
  );

  const setServices = useCallback((services: ServiceItem[]) => {
    setData((prev) => ({ ...prev, services }));
  }, []);

  const updateService = useCallback((id: string, updates: Partial<ServiceItem>) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    }));
  }, []);

  const addService = useCallback(() => {
    setData((prev) => ({
      ...prev,
      services: [...prev.services, { id: `s${Date.now()}`, name: '', description: '' }],
    }));
  }, []);

  const removeService = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  }, []);

  const setWhatsApp = useCallback((whatsapp: Partial<WhatsAppConfig>) => {
    setData((prev) => ({ ...prev, whatsapp: { ...prev.whatsapp, ...whatsapp } }));
  }, []);

  const setTheme = useCallback((theme: Partial<ThemeConfig>) => {
    setData((prev) => ({ ...prev, theme: { ...prev.theme, ...theme } }));
  }, []);

  const setAnalyticsEnabled = useCallback((enabled: boolean) => {
    setData((prev) => ({ ...prev, analyticsEnabled: enabled }));
  }, []);

  return {
    data,
    setTemplate,
    setPersonal,
    setContacts,
    setContactField,
    setSocials,
    setSocialField,
    setServices,
    updateService,
    addService,
    removeService,
    setWhatsApp,
    setTheme,
    setAnalyticsEnabled,
  };
}
