import { useState } from 'react';
import { Briefcase, GripVertical, ChevronDown, X, Plus } from 'lucide-react';
import FormSection from './FormSection';
import type { ServiceItem } from '@/types';

interface Props {
  services: ServiceItem[];
  onUpdate: (id: string, updates: Partial<ServiceItem>) => void;
  onReorder: (services: ServiceItem[]) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
}

export default function ServicesSection({ services, onUpdate, onReorder, onAdd, onRemove }: Props) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }
    const newServices = [...services];
    const [removed] = newServices.splice(dragIndex, 1);
    newServices.splice(dropIndex, 0, removed);
    onReorder(newServices);
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  return (
    <FormSection icon={Briefcase} title="Services">
      <div className="space-y-1">
        {services.map((service, index) => (
          <div
            key={service.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={handleDragEnd}
            className={`group flex items-center gap-2 bg-white border rounded-lg px-2 py-1.5 transition-all ${
              dragIndex === index ? 'opacity-50' : ''
            } ${dragOverIndex === index ? 'border-blue-400 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
          >
            <GripVertical size={14} className="text-gray-400 cursor-grab flex-shrink-0" />
            <input
              type="text"
              value={service.name}
              onChange={(e) => onUpdate(service.id, { name: e.target.value })}
              className="flex-1 text-sm border-none outline-none bg-transparent focus:ring-0 px-0"
              placeholder="Service name"
            />
            <div className="flex items-center gap-1">
              <button
                onClick={() => onUpdate(service.id, { description: service.description ? '' : ' ' })}
                className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
              >
                <ChevronDown
                  size={14}
                  className={`text-gray-400 transition-transform ${service.description !== '' ? 'rotate-180' : ''}`}
                />
              </button>
              <button
                onClick={() => onRemove(service.id)}
                className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ))}
        {services.some((s) => s.description !== '') && (
          <div className="mt-2 space-y-2">
            {services.filter((s) => s.description !== '').map((service) => (
              <div key={`desc-${service.id}`}>
                <label className="text-xs text-gray-500 mb-1 block">{service.name} description</label>
                <textarea
                  value={service.description}
                  onChange={(e) => onUpdate(service.id, { description: e.target.value })}
                  className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors resize-none h-16"
                  placeholder="Service description..."
                />
              </div>
            ))}
          </div>
        )}
        <button
          onClick={onAdd}
          className="w-full flex items-center justify-center gap-1.5 text-sm text-gray-600 border border-dashed border-gray-300 rounded-lg py-2 hover:bg-gray-50 hover:border-gray-400 transition-colors mt-2"
        >
          <Plus size={14} />
          Add Service
        </button>
      </div>
    </FormSection>
  );
}
