import { useRef, useState } from 'react';
import { Camera, X } from 'lucide-react';

interface ImageUploaderProps {
  value: string | null;
  onChange: (value: string | null) => void;
  aspectRatio?: 'square' | 'wide';
  label?: string;
}

export default function ImageUploader({ value, onChange, aspectRatio = 'square', label }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      onChange(reader.result as string);
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const containerClass = aspectRatio === 'wide'
    ? 'w-full h-[100px]'
    : 'w-[120px] h-[120px]';

  return (
    <div>
      {label && <p className="text-sm text-gray-600 mb-2">{label}</p>}
      <div
        onClick={() => !value && inputRef.current?.click()}
        className={`relative ${containerClass} rounded-lg border-2 border-dashed border-gray-300 cursor-pointer overflow-hidden bg-gray-50 hover:border-gray-400 transition-colors flex items-center justify-center`}
      >
        {value ? (
          <>
            <img src={value} alt="Uploaded" className="w-full h-full object-cover" />
            <button
              onClick={(e) => { e.stopPropagation(); onChange(null); }}
              className="absolute top-1 right-1 w-6 h-6 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100"
            >
              <X size={14} className="text-gray-600" />
            </button>
          </>
        ) : loading ? (
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        ) : (
          <div className="flex flex-col items-center gap-1">
            <Camera size={24} className="text-gray-400" />
            <span className="text-xs text-gray-400">Upload Photo</span>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
      </div>
    </div>
  );
}
