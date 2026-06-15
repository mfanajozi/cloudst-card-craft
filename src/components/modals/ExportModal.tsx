import { useRef, useEffect, useState } from 'react';
import { X, Image, Contact, Link2, FileCode } from 'lucide-react';
import QRCodeDisplay from '@/components/shared/QRCodeDisplay';
import type { CardData } from '@/types';

interface Props {
  data: CardData;
  onClose: () => void;
  onExportImage: () => void;
  onExportVCard: () => void;
  onCopyUrl: () => void;
  onExportHtml: () => void;
}

export default function ExportModal({ data, onClose, onExportImage, onExportVCard, onCopyUrl, onExportHtml }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [cardUrl] = useState(`https://cardcraft.app/c/${btoa(data.personal.fullName).replace(/[^a-zA-Z0-9]/g, '').substring(0, 12)}`);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center" onClick={onClose}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[640px] mx-4 animate-in zoom-in-95 duration-300"
        style={{ animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Export Your Card</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Preview */}
        <div className="px-6 py-5 bg-gray-50 flex flex-col items-center">
          <div className="w-[195px] rounded-xl overflow-hidden shadow-lg scale-100 origin-center">
            <div style={{ transform: 'scale(0.5)', transformOrigin: 'top left', width: '390px' }}>
              {/* Mini card rendered via the actual component would need the full renderer - using a simplified visual */}
              <div className="w-[390px] h-[400px] bg-white overflow-hidden">
                <div className="w-full h-[90px] bg-gradient-to-br from-blue-500 to-purple-600" />
                <div className="px-5 pt-3">
                  <div className="w-16 h-16 rounded-full border-4 border-white shadow-md bg-gradient-to-br from-blue-500 to-purple-600 -mt-10 ml-auto flex items-center justify-center">
                    <span className="text-white font-bold">{data.personal.companyName?.charAt(0)}</span>
                  </div>
                  <h3 className="text-lg font-bold -mt-6" style={{ color: data.theme.primaryColor }}>{data.personal.fullName}</h3>
                  <p className="text-xs text-gray-500">{data.personal.jobTitle}</p>
                  <div className="mt-2 space-y-1">
                    {data.contacts.phone.visible && <div className="h-6 bg-gray-100 rounded-full" />}
                    {data.contacts.email.visible && <div className="h-6 bg-gray-100 rounded-full" />}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-3">Your card looks great!</p>
        </div>

        {/* Export Options */}
        <div className="px-6 py-4 space-y-3">
          <button
            onClick={() => { onExportImage(); onClose(); }}
            className="w-full flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
              <Image size={22} className="text-blue-500" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-semibold text-gray-800">High-Resolution Image</p>
              <p className="text-xs text-gray-400">PNG format, perfect for sharing</p>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 group-hover:text-blue-500 transition-colors">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </button>

          <button
            onClick={() => { onExportVCard(); onClose(); }}
            className="w-full flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-green-400 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
              <Contact size={22} className="text-green-500" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-semibold text-gray-800">vCard (.vcf)</p>
              <p className="text-xs text-gray-400">Add to contacts on any device</p>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 group-hover:text-green-500 transition-colors">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </button>

          <button
            onClick={() => { onCopyUrl(); onClose(); }}
            className="w-full flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-purple-400 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0">
              <Link2 size={22} className="text-purple-500" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-semibold text-gray-800">Copy Card URL</p>
              <p className="text-xs text-gray-400">Share via email, text, or social</p>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 group-hover:text-purple-500 transition-colors">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
          </button>

          <button
            onClick={() => { onExportHtml(); onClose(); }}
            className="w-full flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-orange-400 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
              <FileCode size={22} className="text-orange-500" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-semibold text-gray-800">Export HTML File</p>
              <p className="text-xs text-gray-400">Self-contained file for any web host</p>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 group-hover:text-orange-500 transition-colors">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </button>
        </div>

        {/* QR Code */}
        <div className="px-6 py-5 border-t border-gray-100 flex flex-col items-center">
          <QRCodeDisplay url={cardUrl} size={160} />
          <p className="text-sm text-gray-400 mt-2">Or scan this QR code</p>
        </div>
      </div>
    </div>
  );
}
