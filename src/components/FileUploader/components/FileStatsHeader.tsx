import React from 'react';
import { Image, Video, Music, HardDrive } from 'lucide-react';
import { FileItem } from '../../../types';
import { FILE_LIMITS, MAX_TOTAL_STORAGE_BYTES } from '../fileConstants';
import { formatBytes } from '../fileUtils';

interface FileStatsHeaderProps {
  files: FileItem[];
}

export const FileStatsHeader: React.FC<FileStatsHeaderProps> = ({ files }) => {
  const imageCount = files.filter((f) => f.type === 'image').length;
  const videoCount = files.filter((f) => f.type === 'video').length;
  const audioCount = files.filter((f) => f.type === 'audio').length;

  const totalBytes = files.reduce((acc, f) => acc + (f.size || 0), 0);
  const storagePercent = Math.min(
    100,
    Math.round((totalBytes / MAX_TOTAL_STORAGE_BYTES) * 100)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-[#a69cac]/30 p-5 mb-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Imágenes */}
        <div className="flex items-center space-x-3 p-3 bg-[#F8F9FA] rounded-lg border border-gray-100">
          <div className="p-2.5 bg-[#f1dac4] rounded-lg text-[#374342]">
            <Image className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#899B9F] uppercase tracking-wider">
              Imágenes
            </p>
            <p className="text-lg font-bold text-[#374342]">
              {imageCount}{' '}
              <span className="text-xs font-normal text-gray-400">
                / {FILE_LIMITS.image.maxCount}
              </span>
            </p>
          </div>
        </div>

        {/* Videos */}
        <div className="flex items-center space-x-3 p-3 bg-[#F8F9FA] rounded-lg border border-gray-100">
          <div className="p-2.5 bg-[#f1dac4] rounded-lg text-[#374342]">
            <Video className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#899B9F] uppercase tracking-wider">
              Videos
            </p>
            <p className="text-lg font-bold text-[#374342]">
              {videoCount}{' '}
              <span className="text-xs font-normal text-gray-400">
                / {FILE_LIMITS.video.maxCount}
              </span>
            </p>
          </div>
        </div>

        {/* Audios */}
        <div className="flex items-center space-x-3 p-3 bg-[#F8F9FA] rounded-lg border border-gray-100">
          <div className="p-2.5 bg-[#f1dac4] rounded-lg text-[#374342]">
            <Music className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#899B9F] uppercase tracking-wider">
              Audios
            </p>
            <p className="text-lg font-bold text-[#374342]">
              {audioCount}{' '}
              <span className="text-xs font-normal text-gray-400">
                / {FILE_LIMITS.audio.maxCount}
              </span>
            </p>
          </div>
        </div>

        {/* Almacenamiento */}
        <div className="flex items-center space-x-3 p-3 bg-[#F8F9FA] rounded-lg border border-gray-100">
          <div className="p-2.5 bg-[#f1dac4] rounded-lg text-[#374342]">
            <HardDrive className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-[#899B9F] uppercase tracking-wider">
              Espacio Usado
            </p>
            <p className="text-sm font-bold text-[#374342] truncate">
              {formatBytes(totalBytes)}{' '}
              <span className="text-xs font-normal text-gray-400">/ 1 GB</span>
            </p>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  storagePercent > 90 ? 'bg-red-500' : 'bg-[#374342]'
                }`}
                style={{ width: `${Math.max(4, storagePercent)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
