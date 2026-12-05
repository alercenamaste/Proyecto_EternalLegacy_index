export const FILE_LIMITS = {
  image: {
    maxCount: 8,
    maxSize: 10 * 1024 * 1024, // 10 MB
    label: 'Imágenes',
    allowedExtensions: ['jpg', 'jpeg', 'png', 'webp'],
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    prefix: 'Imagen_Archivo_',
  },
  video: {
    maxCount: 4,
    maxSize: 200 * 1024 * 1024, // 200 MB
    label: 'Videos',
    allowedExtensions: ['mp4', 'webm', 'mov'],
    mimeTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
    prefix: 'Video_Archivo_',
  },
  audio: {
    maxCount: 10,
    maxSize: 50 * 1024 * 1024, // 50 MB
    label: 'Audios',
    allowedExtensions: ['mp3', 'wav', 'm4a', 'aac'],
    mimeTypes: [
      'audio/mpeg',
      'audio/wav',
      'audio/mp4',
      'audio/x-m4a',
      'audio/aac',
      'audio/x-aac',
    ],
    prefix: 'Audio_Archivo_',
  },
} as const;

export const MAX_TOTAL_STORAGE_BYTES = 1024 * 1024 * 1024; // 1 GB (1,073,741,824 bytes)

export const API_BASE_URL =
  'http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1';
