import { Image, Contact, Link2, FileCode } from 'lucide-react';

interface Props {
  onExportImage: () => void;
  onExportVCard: () => void;
  onCopyUrl: () => void;
  onExportHtml: () => void;
}

export default function ExportActions({ onExportImage, onExportVCard, onCopyUrl, onExportHtml }: Props) {
  return (
    <div className="mt-6 pt-4 border-t border-gray-200 space-y-2">
      <button
        onClick={onExportImage}
        className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-lg shadow-sm transition-all hover:shadow-md"
      >
        <Image size={16} />
        Export as Image
      </button>
      <button
        onClick={onExportVCard}
        className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-lg border border-gray-200 transition-all"
      >
        <Contact size={16} />
        Export vCard
      </button>
      <div className="flex gap-2">
        <button
          onClick={onCopyUrl}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-lg border border-gray-200 transition-all"
        >
          <Link2 size={14} />
          Copy URL
        </button>
        <button
          onClick={onExportHtml}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-lg border border-gray-200 transition-all"
        >
          <FileCode size={14} />
          Get HTML
        </button>
      </div>
    </div>
  );
}
