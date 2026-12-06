
import React, { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Eye } from 'lucide-react';
import { useFiles } from '../context/FileContext';
import { FileItem } from '../types';

export default function FileUploader() {
  const { files, addFiles, removeFile, clearFiles } = useFiles();
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const [uploading, setUploading] = useState(false);
  //const [uploadProgress, setUploadProgress] = useState(0);


  // 🔹 Tamaños máximos permitidos
  const MAX_SIZES = {
    image: 25 * 1024 * 1024,   // 5 MB
    video: 100 * 1024 * 1024,  // 50 MB
    audio: 50 * 1024 * 1024,  // 10 MB
  };

  // 🔹 Detectar categoría de archivo
  const getFileCategory = (file: File): 'image' | 'video' | 'audio' | null => {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    return null;
  };

  // 🔹 Validar tamaño según tipo
  const isValidFileSize = (file: File) => {
    const category = getFileCategory(file);
    if (!category) return false;
    return file.size <= MAX_SIZES[category];
  };


  // 🔹 Generar nombre automático
  const generateFileName = (index: number) => {
    return `Archivo 1.${index}`;
  };




  const email = localStorage.getItem("email") || "eternallegacynqr@gmail.com"; //esta este correo por sino viene
  // 🔹 Cargar archivos del usuario (al montar)
  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const response = await fetch('http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/UrlsByEmail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });

        const data = await response.json();

        if (Array.isArray(data.urls)) {
          const uniqueUrls: string[] = [...new Set(data.urls as string[])];

          const fetchedFiles = uniqueUrls.map((url: string, index: number) => {
            const ext = url.split('.').pop()?.toLowerCase();
            let type: 'image' | 'video' | 'audio' = 'image';
            if (ext === 'mp4') type = 'video';
            else if (['mp3', 'wav'].includes(ext || '')) type = 'audio';

            return {
              id: `server-${index}`,
              name: `Archivo ${index + 1}`,
              type,
              url,
            };
          });

          clearFiles();
          addFiles(fetchedFiles);
        }
      } catch (error) {
        console.error('Error al obtener archivos del usuario:', error);
      }
    };

    fetchFiles();
  }, []);

  // 🔹 Obtener presigned URL
  const getPresignedUrl = async (file: File) => {
    try {
      const response = await fetch('http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
        }),
      });

      const data = await response.json();
      return data.url || null;
    } catch (error) {
      console.error('Error al obtener URL prefirmada:', error);
      return null;
    }
  };




  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setUploading(true);

    let fileCounter = files.length; // base para nombres correlativos

    const newFiles = await Promise.all(
      acceptedFiles.map(async (file) => {
        const category = getFileCategory(file);

        if (!category) {
          alert(`Tipo de archivo no soportado: ${file.name}`);
          return null;
        }

        
    if (!isValidFileSize(file)) {
      alert(
        `El archivo "${file.name}" supera el tamaño máximo permitido.\n` +
        `Imagen: 25MB | Audio: 50MB | Video: 100MB`
      );
      return null;
    }

        try {
          const presignedUrl = await getPresignedUrl(file);
          if (!presignedUrl) return null;

          const uploadResponse = await fetch(presignedUrl, {
            method: 'PUT',
            headers: { 'Content-Type': file.type },
            body: file,
          });

          if (!uploadResponse.ok) return null;

          const cleanUrl = presignedUrl.split('?')[0];

          const bodyData = {
            url: cleanUrl,
            email,
          };

          await fetch(
            'http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/insertRegisterContenido',
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(bodyData),
            }
          );

          const newName = generateFileName(fileCounter);
          fileCounter++;

          return {
            id: Math.random().toString(36).substr(2, 9),
            name: newName,
            type: category,
            url: cleanUrl,
          };
        } catch (err) {
          console.error('Error en flujo de subida:', err);
          return null;
        }
      })
    );

    addFiles(newFiles.filter(Boolean) as FileItem[]);
    setUploading(false);
  }, [files, addFiles]);



  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': [],
      'video/*': [],
      'audio/*': [],
    },
  });

  // Eliminar archivo
  const deleteFile = async (file: FileItem) => {
    try {

      const bodyData = {
        url: file.url,   // el mismo que insertaste
        email
      };

      console.log(" Eliminando archivo:", bodyData);

      const response = await fetch("http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/deleteFile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      if (!response.ok) {
        console.error("Error al eliminar archivo en backend");
        return;
      }

      // Si todo ok, elimínalo del estado local
      removeFile(file.id);

    } catch (err) {
      console.error("Error eliminando archivo:", err);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragActive ? 'border-[#93BBBF] bg-[#F2F2F2]' : 'border-[#899B9F]'
          }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-[#374342]" />
        <p className="mt-2 text-[#374342]">Drag & drop files here, or click to select files</p>
        <p className="text-sm text-[#899B9F]">Supports images, videos, and audio files</p>
      </div>

      {/* Progreso de subida */}
      {uploading && (
        <div className="mt-4">
          <p className="text-[#374342]">Uploading files...</p>
        </div>
      )}


      {/* Lista de archivos */}
      {files.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-[#374342] mb-4">Uploaded Files</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((file) => (
              <div
                key={file.id}
                className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  {file.type === 'image' && (
                    <img src={file.url} alt={file.name} className="h-12 w-12 object-cover rounded" />
                  )}
                  <span className="text-[#374342] truncate">{file.name}</span>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => setPreviewFile(file)} className="p-1 hover:bg-[#F2F2F2] rounded">
                    <Eye className="h-5 w-5 text-[#374342]" />
                  </button>
                  <button onClick={() => deleteFile(file)} className="p-1 hover:bg-[#F2F2F2] rounded">
                    <X className="h-5 w-5 text-[#374342]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preview emergente */}
      {previewFile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-4 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-[#374342]">Preview: {previewFile.name}</h3>
              <button onClick={() => setPreviewFile(null)} className="p-1 hover:bg-[#F2F2F2] rounded">
                <X className="h-5 w-5 text-[#374342]" />
              </button>
            </div>
            <div className="flex justify-center">
              {previewFile.type === 'image' && (
                <img src={previewFile.url} alt={previewFile.name} className="max-h-[60vh] object-contain" />
              )}
              {previewFile.type === 'video' && (
                <video src={previewFile.url} controls className="max-h-[60vh]" />
              )}
              {previewFile.type === 'audio' && <audio src={previewFile.url} controls />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
