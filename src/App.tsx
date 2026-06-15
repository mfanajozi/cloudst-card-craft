import { useState, useCallback } from 'react';
import html2canvas from 'html2canvas-pro';
import TopBar from '@/components/layout/TopBar';
import EditorSidebar from '@/components/layout/EditorSidebar';
import PreviewArea from '@/components/layout/PreviewArea';
import ExportModal from '@/components/modals/ExportModal';
import PreviewModal from '@/components/modals/PreviewModal';
import AnalyticsPanel from '@/components/modals/AnalyticsPanel';
import Toast from '@/components/shared/Toast';
import { useCardData } from '@/hooks/useCardData';
import { useToast } from '@/hooks/useToast';
import { useClipboard } from '@/hooks/useClipboard';
import { downloadVCard } from '@/utils/vcard';
import { downloadHtmlFile } from '@/utils/exportHtml';

export default function App() {
  const { data, ...setters } = useCardData();
  const { toasts, show, remove } = useToast();
  const { copy } = useClipboard();
  const [showExport, setShowExport] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const handleExportImage = useCallback(async () => {
    const previewEl = document.getElementById('card-preview');
    if (!previewEl) return;
    try {
      const canvas = await html2canvas(previewEl, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: data.theme.cardBackground,
        logging: false,
      });
      const link = document.createElement('a');
      link.download = `${data.personal.fullName.replace(/\s+/g, '_')}_card.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      show('Image downloaded successfully!', 'success');
    } catch {
      show('Failed to export image. Please try again.', 'error');
    }
  }, [data, show]);

  const handleExportVCard = useCallback(() => {
    downloadVCard(data);
    show('vCard downloaded!', 'success');
  }, [data, show]);

  const handleCopyUrl = useCallback(async () => {
    const url = `https://cardcraft.app/c/${btoa(data.personal.fullName).replace(/[^a-zA-Z0-9]/g, '').substring(0, 12)}`;
    const success = await copy(url);
    if (success) {
      show('Card link copied to clipboard!', 'success');
    } else {
      show('Failed to copy link.', 'error');
    }
  }, [data, copy, show]);

  const handleExportHtml = useCallback(() => {
    downloadHtmlFile(data);
    show('HTML file downloaded! Upload it to any static host.', 'success');
  }, [data, show]);

  const handleShare = useCallback(async () => {
    const url = `https://cardcraft.app/c/${btoa(data.personal.fullName).replace(/[^a-zA-Z0-9]/g, '').substring(0, 12)}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${data.personal.fullName} - Digital Card`,
          text: 'Check out my digital card!',
          url,
        });
      } catch {
        // User cancelled
      }
    } else {
      const success = await copy(url);
      if (success) {
        show('Link copied to clipboard!', 'success');
      }
    }
  }, [data, copy, show]);

  return (
    <div className="h-screen w-screen overflow-hidden bg-white">
      {/* Top Bar */}
      <TopBar
        data={data}
        onPreview={() => setShowPreview(true)}
        onExport={() => setShowExport(true)}
        onAnalytics={() => setShowAnalytics(!showAnalytics)}
        showAnalytics={showAnalytics}
        onShare={handleShare}
      />

      {/* Editor Sidebar */}
      <EditorSidebar
        data={data}
        setTemplate={setters.setTemplate}
        setPersonal={setters.setPersonal}
        setContactField={setters.setContactField}
        setSocialField={setters.setSocialField}
        setServices={setters.setServices}
        updateService={setters.updateService}
        addService={setters.addService}
        removeService={setters.removeService}
        setWhatsApp={setters.setWhatsApp}
        setTheme={setters.setTheme}
        setAnalyticsEnabled={setters.setAnalyticsEnabled}
        onExportImage={handleExportImage}
        onExportVCard={handleExportVCard}
        onCopyUrl={handleCopyUrl}
        onExportHtml={handleExportHtml}
      />

      {/* Preview Area */}
      <PreviewArea data={data} />

      {/* Modals */}
      {showExport && (
        <ExportModal
          data={data}
          onClose={() => setShowExport(false)}
          onExportImage={handleExportImage}
          onExportVCard={handleExportVCard}
          onCopyUrl={handleCopyUrl}
          onExportHtml={handleExportHtml}
        />
      )}

      {showPreview && (
        <PreviewModal data={data} onClose={() => setShowPreview(false)} />
      )}

      {showAnalytics && data.analyticsEnabled && (
        <AnalyticsPanel onClose={() => setShowAnalytics(false)} />
      )}

      {/* Toast Notifications */}
      <Toast toasts={toasts} onRemove={remove} />
    </div>
  );
}
