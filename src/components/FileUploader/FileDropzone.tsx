import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';
import { FileItem } from '../../types';

interface FileDropzoneProps {
  onFilesAdded: (files: FileItem[]) => void;
}

export function FileDropzone({ onFilesAdded }: FileDropzoneProps) {
  // Función para manejar la subida de archivos
  const handleFileUpload = async (acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type.split('/')[0] as 'image' | 'video' | 'audio',
      url: URL.createObjectURL(file), // Cambia esto por la URL real de S3
    }));
    onFilesAdded(newFiles);
  };

  // Llamamos a handleFileUpload cuando se sueltan archivos
  const onDrop = useCallback((acceptedFiles: File[]) => {
    handleFileUpload(acceptedFiles); // Llama a handleFileUpload
  }, [handleFileUpload]);

  // Usamos el hook useDropzone para manejar el arrastre y la carga
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': [],
      'video/*': [],
      'audio/*': [],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
        isDragActive ? 'border-[#93BBBF] bg-[#F2F2F2]' : 'border-[#899B9F]'
      }`}
    >
      <input {...getInputProps()} />
      <Upload className="mx-auto h-12 w-12 text-[#374342]" />
      <p className="mt-2 text-[#374342]">
        Drag & drop files here, or click to select files
      </p>
      <p className="text-sm text-[#899B9F]">
        Supports images, videos, and audio files
      </p>
    </div>
  );
}

/*import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';
import { FileItem } from '../../types';

interface FileDropzoneProps {
  onFilesAdded: (files: FileItem[]) => void;
}

export function FileDropzone({ onFilesAdded }: FileDropzoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type.split('/')[0] as 'image' | 'video' | 'audio',
      url: URL.createObjectURL(file),
    }));
    onFilesAdded(newFiles);
  }, [onFilesAdded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': [],
      'video/*': [],
      'audio/*': [],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
        isDragActive ? 'border-[#93BBBF] bg-[#F2F2F2]' : 'border-[#899B9F]'
      }`}
    >
      <input {...getInputProps()} />
      <Upload className="mx-auto h-12 w-12 text-[#374342]" />
      <p className="mt-2 text-[#374342]">
        Drag & drop files here, or click to select files
      </p>
      <p className="text-sm text-[#899B9F]">
        Supports images, videos, and audio files
      </p>
    </div>
  );
}*/