import React from 'react';
import { X } from 'lucide-react';
import { FileItem } from '../../types';

interface FilePreviewProps {
  file: FileItem;
  onClose: () => void;
}

export function FilePreview({ file, onClose }: FilePreviewProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-4 max-w-2xl w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-[#374342]">
            Preview: {file.name}
          </h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#F2F2F2] rounded"
          >
            <X className="h-5 w-5 text-[#374342]" />
          </button>
        </div>
        <div className="flex justify-center">
          {file.type === 'image' && (
            <img
              src={file.url}
              alt={file.name}
              className="max-h-[60vh] object-contain"
            />
          )}
          {file.type === 'video' && (
            <video
              src={file.url}
              controls
              className="max-h-[60vh]"
            />
          )}
          {file.type === 'audio' && (
            <audio src={file.url} controls />
          )}
        </div>
      </div>
    </div>
  );
}