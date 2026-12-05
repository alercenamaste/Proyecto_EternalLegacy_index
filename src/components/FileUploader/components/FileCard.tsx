import React from 'react';
import {
  Eye,
  Trash2,
  Play,
  Music,
  CheckCircle2,
  Film,
} from 'lucide-react';
import { FileItem } from '../../../types';
import { formatBytes, getFileExtension } from '../fileUtils';

interface FileCardProps {
  file: FileItem;
  onPreview: (file: FileItem) => void;
  onDelete: (file: FileItem) => void;
}

export const FileCard: React.FC<FileCardProps> = React.memo(({
  file,
  onPreview,
  onDelete,
}) => {
  const ext = (file.extension || getFileExtension(file.url)).toUpperCase();

  return (
    <div className="relative bg-white rounded-xl shadow-sm border border-[#a69cac]/30 hover:border-[#374342] hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      {/* HEADER MULTIMEDIA */}
      <div className="relative w-full h-36 bg-[#F8F9FA] rounded-t-xl overflow-hidden flex items-center justify-center border-b border-gray-100">
        {/* IMAGEN */}
        {file.type === 'image' && (
          <img
            src={file.preview || file.url}
            alt={file.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}

        {/* VIDEO */}
        {file.type === 'video' && (
          <div
            className="relative w-full h-full flex items-center justify-center bg-gray-900 cursor-pointer"
            onClick={() => onPreview(file)}
          >
            {file.preview ? (
              <img
                src={file.preview}
                alt={file.name}
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
              />
            ) : (
              <video
                src={file.url}
                className="w-full h-full object-cover opacity-80"
                preload="metadata"
              />
            )}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/90 text-[#374342] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play className="h-5 w-5 fill-current ml-0.5" />
              </div>
            </div>
            <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 rounded text-[10px] text-white font-medium flex items-center space-x-1">
              <Film className="h-3 w-3" />
              <span>{ext}</span>
            </div>
          </div>
        )}

        {/* AUDIO */}
        {file.type === 'audio' && (
          <div
            className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#f1dac4]/40 to-[#F2F2F2] cursor-pointer"
            onClick={() => onPreview(file)}
          >
            <div className="w-12 h-12 rounded-full bg-[#374342] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Music className="h-6 w-6" />
            </div>
            <span className="text-[11px] font-semibold text-[#374342] mt-2 tracking-wider">
              {ext || 'AUDIO'}
            </span>
          </div>
        )}

        {/* Badge Estado Subido */}
        <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/90 backdrop-blur-sm rounded-full text-[11px] font-medium text-green-700 flex items-center space-x-1 shadow-sm">
          <CheckCircle2 className="h-3 w-3 text-green-600" />
          <span>Subido</span>
        </div>
      </div>

      {/* DETALLES DEL ARCHIVO */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-bold text-sm text-[#374342] truncate" title={file.name}>
            {file.name}
          </h4>

          <p className="text-xs text-[#899B9F] mt-1 truncate">
            {file.size ? `${ext} · ${formatBytes(file.size)}` : ext}
          </p>
        </div>

        {/* ACCIONES */}
        <div className="flex items-center justify-end space-x-2 pt-3 mt-3 border-t border-gray-100">
          <button
            onClick={() => onPreview(file)}
            className="p-1.5 text-[#374342] hover:bg-[#F2F2F2] rounded-lg transition-colors"
            title="Visualizar archivo"
          >
            <Eye className="h-4 w-4" />
          </button>

          <button
            onClick={() => onDelete(file)}
            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Eliminar archivo"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
});
