import { FileItem } from '../../types';
import { FILE_LIMITS, MAX_TOTAL_STORAGE_BYTES } from './fileConstants';
import { FileCategory, ValidationErrorItem } from './types';

export const getFileExtension = (filenameOrUrl: string): string => {
  const cleanPath = filenameOrUrl.split('?')[0];
  const parts = cleanPath.split('.');
  if (parts.length > 1) {
    return parts.pop()?.toLowerCase() || '';
  }
  return '';
};

export const getFileCategory = (
  fileOrUrl: File | string
): FileCategory | null => {
  if (typeof fileOrUrl !== 'string') {
    const mime = fileOrUrl.type.toLowerCase();
    if (mime.startsWith('image/')) return 'image';
    if (mime.startsWith('video/')) return 'video';
    if (mime.startsWith('audio/')) return 'audio';

    const ext = getFileExtension(fileOrUrl.name);
    if (FILE_LIMITS.image.allowedExtensions.includes(ext)) return 'image';
    if (FILE_LIMITS.video.allowedExtensions.includes(ext)) return 'video';
    if (FILE_LIMITS.audio.allowedExtensions.includes(ext)) return 'audio';
    return null;
  }

  const ext = getFileExtension(fileOrUrl);
  if (FILE_LIMITS.image.allowedExtensions.includes(ext)) return 'image';
  if (FILE_LIMITS.video.allowedExtensions.includes(ext)) return 'video';
  if (FILE_LIMITS.audio.allowedExtensions.includes(ext)) return 'audio';
  return 'image';
};

export const getEffectiveMimeType = (
  fileOrUrl: File | string,
  category?: FileCategory | null
): string => {
  const cat = category || getFileCategory(fileOrUrl);
  const ext = typeof fileOrUrl === 'string'
    ? getFileExtension(fileOrUrl)
    : getFileExtension(fileOrUrl.name);
  const nativeMime = typeof fileOrUrl !== 'string' ? fileOrUrl.type.toLowerCase() : '';

  if (cat === 'video') {
    if (ext === 'mp4') return 'video/mp4';
    if (ext === 'webm') return 'video/webm';
    if (ext === 'mov') return 'video/quicktime';
    if (nativeMime && nativeMime.startsWith('video/')) return nativeMime;
    return 'video/mp4';
  }

  if (cat === 'image') {
    if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
    if (ext === 'png') return 'image/png';
    if (ext === 'webp') return 'image/webp';
    if (nativeMime && nativeMime.startsWith('image/')) return nativeMime;
    return 'image/jpeg';
  }

  if (cat === 'audio') {
    if (ext === 'mp3') return 'audio/mpeg';
    if (ext === 'wav') return 'audio/wav';
    if (ext === 'm4a') return 'audio/mp4';
    if (ext === 'aac') return 'audio/aac';
    if (nativeMime && nativeMime.startsWith('audio/')) return nativeMime;
    return 'audio/mpeg';
  }

  return nativeMime || 'application/octet-stream';
};

export const formatBytes = (bytes: number, decimals = 1): string => {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

export const formatDuration = (seconds?: number): string => {
  if (!seconds || isNaN(seconds)) return '00:00';
  const s = Math.floor(seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;

  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(remMins).padStart(
      2,
      '0'
    )}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const computeFormattedFileName = (
  category: FileCategory,
  indexNumber: number
): string => {
  const prefix = FILE_LIMITS[category].prefix;
  const padded = String(indexNumber).padStart(2, '0');
  return `${prefix}${padded}`;
};

export const standardizeFileNames = (files: FileItem[]): FileItem[] => {
  const counts: Record<FileCategory, number> = {
    image: 0,
    video: 0,
    audio: 0,
  };

  return files.map((file) => {
    const cat = file.type || getFileCategory(file.url) || 'image';
    counts[cat] += 1;
    return {
      ...file,
      type: cat,
      name: computeFormattedFileName(cat, counts[cat]),
    };
  });
};

export const extractMediaMetadata = async (
  file: File
): Promise<{
  preview?: string;
  duration?: number;
  resolution?: string;
  dimensions?: string;
}> => {
  const category = getFileCategory(file);

  if (category === 'image') {
    return new Promise((resolve) => {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        resolve({
          preview: objectUrl,
          dimensions: `${img.naturalWidth} × ${img.naturalHeight}`,
        });
      };
      img.onerror = () => {
        resolve({ preview: objectUrl });
      };
      img.src = objectUrl;
    });
  }

  if (category === 'video') {
    return new Promise((resolve) => {
      const objectUrl = URL.createObjectURL(file);
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.src = objectUrl;
      video.muted = true;
      video.playsInline = true;

      const timeoutId = setTimeout(() => {
        resolve({ preview: undefined, duration: undefined });
      }, 4000);

      video.onloadeddata = () => {
        clearTimeout(timeoutId);
        try {
          video.currentTime = Math.min(1, Math.max(0.1, video.duration / 2 || 0.5));
        } catch {
          resolve({
            duration: video.duration || undefined,
            resolution:
              video.videoWidth && video.videoHeight
                ? `${video.videoWidth} × ${video.videoHeight}`
                : undefined,
          });
        }
      };

      video.onseeked = () => {
        clearTimeout(timeoutId);
        let preview: string | undefined = undefined;
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 320;
          canvas.height = 180;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            preview = canvas.toDataURL('image/jpeg', 0.8);
          }
        } catch {
          preview = undefined;
        }

        resolve({
          preview,
          duration: video.duration || undefined,
          resolution:
            video.videoWidth && video.videoHeight
              ? `${video.videoWidth} × ${video.videoHeight}`
              : undefined,
        });
      };

      video.onerror = () => {
        clearTimeout(timeoutId);
        resolve({});
      };
    });
  }

  if (category === 'audio') {
    return new Promise((resolve) => {
      const objectUrl = URL.createObjectURL(file);
      const audio = new Audio();
      audio.preload = 'metadata';
      audio.src = objectUrl;

      const timeoutId = setTimeout(() => {
        resolve({});
      }, 3000);

      audio.onloadedmetadata = () => {
        clearTimeout(timeoutId);
        resolve({
          duration: audio.duration || undefined,
        });
      };

      audio.onerror = () => {
        clearTimeout(timeoutId);
        resolve({});
      };
    });
  }

  return {};
};

export const validateIncomingFiles = (
  incomingFiles: File[],
  currentFiles: FileItem[]
): {
  validFiles: Array<{ file: File; category: FileCategory }>;
  errors: ValidationErrorItem[];
} => {
  const errors: ValidationErrorItem[] = [];
  const validFiles: Array<{ file: File; category: FileCategory }> = [];

  const currentCounts: Record<FileCategory, number> = {
    image: currentFiles.filter((f) => f.type === 'image').length,
    video: currentFiles.filter((f) => f.type === 'video').length,
    audio: currentFiles.filter((f) => f.type === 'audio').length,
  };

  const plannedCounts = { ...currentCounts };

  let currentTotalStorage = currentFiles.reduce(
    (sum, f) => sum + (f.size || 0),
    0
  );

  for (const file of incomingFiles) {
    const category = getFileCategory(file);

    if (!category) {
      errors.push({
        fileName: file.name,
        reason: `Tipo de archivo no permitido. Solo se admiten imágenes (JPG, PNG, WEBP), videos (MP4, WEBM, MOV) y audios (MP3, WAV, M4A, AAC).`,
      });
      continue;
    }

    const config = FILE_LIMITS[category];

    // Validación de peso individual
    if (file.size > config.maxSize) {
      errors.push({
        fileName: file.name,
        reason: `El archivo pesa ${formatBytes(
          file.size
        )}. El límite máximo para ${config.label.toLowerCase()} es ${formatBytes(
          config.maxSize
        )}.`,
      });
      continue;
    }

    // Validación de cantidad máxima
    if (plannedCounts[category] >= config.maxCount) {
      const disponibles = Math.max(0, config.maxCount - currentCounts[category]);
      errors.push({
        fileName: file.name,
        reason: `Límite alcanzado de ${config.maxCount} ${config.label.toLowerCase()}. ${
          disponibles > 0
            ? `Solo puedes agregar ${disponibles} más.`
            : `No puedes agregar más ${config.label.toLowerCase()}.`
        }`,
      });
      continue;
    }

    // Validación de almacenamiento total
    if (currentTotalStorage + file.size > MAX_TOTAL_STORAGE_BYTES) {
      errors.push({
        fileName: file.name,
        reason: `Supera el límite total de almacenamiento permitido de 1 GB. Espacio disponible: ${formatBytes(
          Math.max(0, MAX_TOTAL_STORAGE_BYTES - currentTotalStorage)
        )}.`,
      });
      continue;
    }

    plannedCounts[category] += 1;
    currentTotalStorage += file.size;
    validFiles.push({ file, category });
  }

  return { validFiles, errors };
};
