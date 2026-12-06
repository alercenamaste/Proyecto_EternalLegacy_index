import React from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, Video, Music } from 'lucide-react';
import { FILE_LIMITS } from '../fileConstants';

interface FileDropzoneAreaProps {
  onDropFiles: (files: File[]) => void;
  disabled?: boolean;
}

export const FileDropzoneArea: React.FC<FileDropzoneAreaProps> = ({
  onDropFiles,
  disabled = false,
}) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onDropFiles,
    disabled,
    accept: {
      'image/*': ['.jpg', '.jpeg', '.png', '.webp'],
      'video/*': ['.mp4', '.webm', '.mov'],
      'audio/*': ['.mp3', '.wav', '.m4a', '.aac'],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
        isDragActive
          ? 'border-[#93BBBF] bg-[#F2F2F2] scale-[1.01]'
          : 'border-[#899B9F] bg-white hover:border-[#374342] hover:bg-[#FAF9F6]'
      } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
    >
      <input {...getInputProps()} />

      <div className="mx-auto w-16 h-16 mb-3 rounded-full bg-[#f1dac4]/60 flex items-center justify-center text-[#374342]">
        <Upload className="h-8 w-8" />
      </div>

      <h3 className="text-xl font-bold text-[#374342]">
        Arrastra tus recuerdos aquí
      </h3>
      <p className="mt-1 text-sm text-[#899B9F]">
        o haz clic para seleccionar archivos desde tu dispositivo
      </p>

      {/* Reglas visuales resumidas */}
      <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#F8F9FA] rounded-full text-xs text-[#374342] border border-gray-200">
          <Image className="h-3.5 w-3.5 text-[#374342]" />
          <span>
            <strong>Imágenes:</strong> hasta {FILE_LIMITS.image.maxCount} (máx.{' '}
            10 MB)
          </span>
        </div>

        <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#F8F9FA] rounded-full text-xs text-[#374342] border border-gray-200">
          <Video className="h-3.5 w-3.5 text-[#374342]" />
          <span>
            <strong>Videos:</strong> hasta {FILE_LIMITS.video.maxCount} (máx.{' '}
            200 MB)
          </span>
        </div>

        <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#F8F9FA] rounded-full text-xs text-[#374342] border border-gray-200">
          <Music className="h-3.5 w-3.5 text-[#374342]" />
          <span>
            <strong>Audios:</strong> hasta {FILE_LIMITS.audio.maxCount} (máx.{' '}
            50 MB)
          </span>
        </div>
      </div>
    </div>
  );
};
