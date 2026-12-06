import React from 'react';
import { X, Film, Music, Image as ImageIcon } from 'lucide-react';
import { FileItem } from '../../../types';
import { getEffectiveMimeType } from '../fileUtils';

interface FilePreviewModalProps {
  file: FileItem | null;
  onClose: () => void;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({
  file,
  onClose,
}) => {
  if (!file) return null;

  const videoMime = file.type === 'video' ? getEffectiveMimeType(file.url, 'video') : undefined;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl p-6 max-w-3xl w-full shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
        {/* Cabecera modal */}
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-100">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-[#f1dac4] rounded-lg text-[#374342]">
              {file.type === 'image' && <ImageIcon className="h-5 w-5" />}
              {file.type === 'video' && <Film className="h-5 w-5" />}
              {file.type === 'audio' && <Music className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#374342] truncate max-w-md">
                {file.name}
              </h3>
              <p className="text-xs text-[#899B9F]">Visualizador multimedia</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido multimedia */}
        <div className="flex-1 overflow-auto flex items-center justify-center min-h-[300px] bg-black/5 rounded-xl p-4">
          {file.type === 'image' && (
            <img
              src={file.preview || file.url}
              alt={file.name}
              className="max-h-[65vh] max-w-full object-contain rounded-lg shadow"
            />
          )}

          {file.type === 'video' && (
            <video
              key={file.url}
              src={file.url}
              controls
              playsInline
              preload="auto"
              poster={file.preview}
              className="max-h-[65vh] max-w-full rounded-lg shadow"
            >
              Tu navegador no soporta la reproducción de este video.
            </video>
          )}

          {file.type === 'audio' && (
            <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-sm text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#f1dac4] text-[#374342] flex items-center justify-center">
                <Music className="h-8 w-8" />
              </div>
              <p className="font-bold text-[#374342] mb-4">{file.name}</p>
              <audio src={file.url} controls className="w-full" autoPlay />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
