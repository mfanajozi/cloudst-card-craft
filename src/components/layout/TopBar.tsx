import { Eye, Download, Share2, BarChart3, Layout } from 'lucide-react';
import { TEMPLATE_CONFIG } from '@/utils/constants';
import type { CardData } from '@/types';

interface TopBarProps {
  data: CardData;
  onPreview: () => void;
  onExport: () => void;
  onAnalytics: () => void;
  showAnalytics: boolean;
  onShare: () => void;
}

export default function TopBar({ data, onPreview, onExport, onAnalytics, showAnalytics, onShare }: TopBarProps) {
  const templateName = TEMPLATE_CONFIG[data.template].name;

  return (
    <header className="fixed top-0 left-0 right-0 h-[60px] bg-white border-b border-gray-200 shadow-sm z-50 flex items-center justify-between px-4 md:px-6">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="relative w-8 h-8">
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 opacity-30 transform rotate-6" />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Layout size={16} className="text-white" />
          </div>
        </div>
        <div className="hidden sm:block">
          <h1 className="text-lg font-semibold text-gray-900 leading-tight">
            Card<span className="text-blue-500">Craft</span>
          </h1>
          <p className="text-xs text-gray-400 -mt-0.5">Digital Card Studio</p>
        </div>
      </div>

      {/* Template Badge */}
      <div className="hidden md:block">
        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          {templateName}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {data.analyticsEnabled && (
          <button
            onClick={onAnalytics}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              showAnalytics ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100 text-gray-500'
            }`}
            title="Analytics"
          >
            <BarChart3 size={18} />
          </button>
        )}
        <button
          onClick={onPreview}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <Eye size={16} />
          <span>Preview</span>
        </button>
        <button
          onClick={onShare}
          className="sm:hidden w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <Share2 size={16} />
        </button>
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-lg shadow-sm transition-all hover:shadow-md"
        >
          <Download size={16} />
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>
    </header>
  );
}
