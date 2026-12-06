import React from 'react';
import { Eye, X } from 'lucide-react';
import { FileItem } from '../../types';

interface FileListProps {
  files: FileItem[];
  onRemove: (id: string) => void;
  onPreview: (file: FileItem) => void;
}

export function FileList({ files, onRemove, onPreview }: FileListProps) {
  if (files.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-[#374342] mb-4">
        Uploaded Files
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {files.map(file => (
          <div
            key={file.id}
            className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between"
          >
            <div className="flex items-center space-x-3">
              <span className="text-[#374342] truncate">{file.name}</span>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => onPreview(file)}
                className="p-1 hover:bg-[#F2F2F2] rounded"
              >
                <Eye className="h-5 w-5 text-[#374342]" />
              </button>
              <button
                onClick={() => onRemove(file.id)}
                className="p-1 hover:bg-[#F2F2F2] rounded"
              >
                <X className="h-5 w-5 text-[#374342]" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}