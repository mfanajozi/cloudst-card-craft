import type { CardData } from '@/types';
import TemplateGallery from '@/components/editor/TemplateGallery';
import PersonalInfoSection from '@/components/editor/PersonalInfoSection';
import ContactDetailsSection from '@/components/editor/ContactDetailsSection';
import SocialLinksSection from '@/components/editor/SocialLinksSection';
import ServicesSection from '@/components/editor/ServicesSection';
import WhatsAppCTASection from '@/components/editor/WhatsAppCTASection';
import ThemeColorsSection from '@/components/editor/ThemeColorsSection';
import AnalyticsToggle from '@/components/editor/AnalyticsToggle';
import ExportActions from '@/components/editor/ExportActions';

interface Props {
  data: CardData;
  setTemplate: (t: CardData['template']) => void;
  setPersonal: (u: Partial<CardData['personal']>) => void;
  setContactField: (k: keyof CardData['contacts'], f: 'value' | 'visible', v: string | boolean) => void;
  setSocialField: (p: keyof CardData['socials'], f: 'enabled' | 'url', v: boolean | string) => void;
  setServices: (s: CardData['services']) => void;
  updateService: (id: string, u: Partial<CardData['services'][0]>) => void;
  addService: () => void;
  removeService: (id: string) => void;
  setWhatsApp: (u: Partial<CardData['whatsapp']>) => void;
  setTheme: (u: Partial<CardData['theme']>) => void;
  setAnalyticsEnabled: (v: boolean) => void;
  onExportImage: () => void;
  onExportVCard: () => void;
  onCopyUrl: () => void;
  onExportHtml: () => void;
}

export default function EditorSidebar(props: Props) {
  return (
    <aside className="w-full lg:w-[400px] h-[calc(100vh-60px)] bg-gray-50 border-r border-gray-200 overflow-y-auto fixed top-[60px] left-0 z-40"
      style={{ scrollbarWidth: 'thin', scrollbarColor: '#d1d5db transparent' }}
    >
      <div className="p-4 md:p-6 pb-8">
        <TemplateGallery selected={props.data.template} onSelect={props.setTemplate} />
        <PersonalInfoSection personal={props.data.personal} onChange={props.setPersonal} />
        <ContactDetailsSection contacts={props.data.contacts} onChange={props.setContactField} />
        <SocialLinksSection socials={props.data.socials} onChange={props.setSocialField} />
        <ServicesSection
          services={props.data.services}
          onUpdate={props.updateService}
          onReorder={props.setServices}
          onAdd={props.addService}
          onRemove={props.removeService}
        />
        <WhatsAppCTASection whatsapp={props.data.whatsapp} onChange={props.setWhatsApp} />
        <ThemeColorsSection theme={props.data.theme} onChange={props.setTheme} />
        <AnalyticsToggle enabled={props.data.analyticsEnabled} onChange={props.setAnalyticsEnabled} />
        <ExportActions
          onExportImage={props.onExportImage}
          onExportVCard={props.onExportVCard}
          onCopyUrl={props.onCopyUrl}
          onExportHtml={props.onExportHtml}
        />
      </div>
    </aside>
  );
}
