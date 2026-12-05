import axios from 'axios';
import { API_BASE_URL } from './fileConstants';

export const getPresignedUrl = async (
  fileName: string,
  fileType: string
): Promise<string | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fileName, fileType }),
    });

    if (!response.ok) {
      console.error('Error solicitando URL prefirmada:', response.status);
      return null;
    }

    const data = await response.json();
    return data.url || null;
  } catch (error) {
    console.error('Error al obtener URL prefirmada:', error);
    return null;
  }
};

export const uploadToS3WithProgress = async (
  presignedUrl: string,
  file: File,
  mimeType: string,
  onProgress: (percent: number) => void
): Promise<boolean> => {
  try {
    const contentType = mimeType || file.type || 'application/octet-stream';
    const response = await axios.put(presignedUrl, file, {
      headers: {
        'Content-Type': contentType,
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && progressEvent.total > 0) {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(Math.min(100, Math.max(0, percent)));
        }
      },
    });

    return response.status >= 200 && response.status < 300;
  } catch (error) {
    console.error('Error en subida real a S3:', error);
    return false;
  }
};

export const registerUploadedFile = async (
  url: string,
  email: string
): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/insertRegisterContenido`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url, email }),
    });

    return response.ok;
  } catch (error) {
    console.error('Error registrando contenido en base de datos:', error);
    return false;
  }
};

export const deleteFileFromBackend = async (
  url: string,
  email: string
): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/deleteFile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url, email }),
    });

    return response.ok;
  } catch (error) {
    console.error('Error eliminando archivo en backend:', error);
    return false;
  }
};

export const fetchUrlsByEmail = async (email: string): Promise<string[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/UrlsByEmail`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) return [];

    const data = await response.json();
    if (Array.isArray(data.urls)) {
      return [...new Set(data.urls as string[])];
    }
    return [];
  } catch (error) {
    console.error('Error al obtener URLs por email:', error);
    return [];
  }
};
