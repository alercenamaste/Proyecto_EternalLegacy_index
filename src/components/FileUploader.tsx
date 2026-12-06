import React, { useState, useEffect, useCallback } from 'react';
import { useFiles } from '../context/FileContext';
import { FileItem } from '../types';
import {
  extractMediaMetadata,
  getFileCategory,
  getFileExtension,
  getEffectiveMimeType,
  standardizeFileNames,
  validateIncomingFiles,
  computeFormattedFileName,
} from './FileUploader/fileUtils';
import {
  deleteFileFromBackend,
  fetchUrlsByEmail,
  getPresignedUrl,
  registerUploadedFile,
  uploadToS3WithProgress,
} from './FileUploader/uploadService';
import { UploadProgressTask, ValidationErrorItem, FileCategory } from './FileUploader/types';
import { FileStatsHeader } from './FileUploader/components/FileStatsHeader';
import { FileDropzoneArea } from './FileUploader/components/FileDropzoneArea';
import { UploadProgressList } from './FileUploader/components/UploadProgressList';
import { FileCard } from './FileUploader/components/FileCard';
import { FilePreviewModal } from './FileUploader/components/FilePreviewModal';
import { ValidationErrorAlert } from './FileUploader/components/ValidationErrorAlert';

export default function FileUploader() {
  const { files, addFiles, removeFile, clearFiles, setFiles } = useFiles();
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const [uploadTasks, setUploadTasks] = useState<UploadProgressTask[]>([]);
  const [validationErrors, setValidationErrors] = useState<ValidationErrorItem[]>([]);
  const [loadingInitial, setLoadingInitial] = useState(false);

  const email = localStorage.getItem('email') || 'eternallegacynqr@gmail.com';

  // 🔹 Cargar archivos existentes del usuario al montar
  useEffect(() => {
    let isMounted = true;

    const loadUserFiles = async () => {
      setLoadingInitial(true);
      try {
        const urls = await fetchUrlsByEmail(email);

        if (isMounted && Array.isArray(urls)) {
          const rawFiles: FileItem[] = urls.map((url, idx) => {
            const category = getFileCategory(url) || 'image';
            const ext = getFileExtension(url);

            return {
              id: `server-${encodeURIComponent(url.split('?')[0])}`,
              name: `Archivo ${idx + 1}`,
              type: category,
              url,
              extension: ext,
            };
          });

          // Estandarizar nombres consistentes: Imagen_Archivo_01, Video_Archivo_01...
          const formattedFiles = standardizeFileNames(rawFiles);
          setFiles(formattedFiles);
        }
      } catch (err) {
        console.error('Error cargando archivos del usuario:', err);
      } finally {
        if (isMounted) setLoadingInitial(false);
      }
    };

    loadUserFiles();

    return () => {
      isMounted = false;
    };
  }, [email, setFiles]);

  // 🔹 Manejo de subida cuando se arrastran o seleccionan archivos
  const handleDropFiles = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      // 1. Validaciones estrictas de tipo, cantidad y peso
      const { validFiles, errors } = validateIncomingFiles(acceptedFiles, files);

      if (errors.length > 0) {
        setValidationErrors(errors);
      }

      if (validFiles.length === 0) return;

      // Contadores temporales para asignar el nombre de una vez
      const currentCategoryCounts: Record<FileCategory, number> = {
        image: files.filter((f) => f.type === 'image').length,
        video: files.filter((f) => f.type === 'video').length,
        audio: files.filter((f) => f.type === 'audio').length,
      };

      // 2. Procesar cada archivo en paralelo con su propio progreso
      for (const item of validFiles) {
        const { file, category } = item;
        currentCategoryCounts[category] += 1;
        const assignedName = computeFormattedFileName(
          category,
          currentCategoryCounts[category]
        );
        const taskId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

        // Registrar tarea en estado de subida
        const newTask: UploadProgressTask = {
          id: taskId,
          fileName: file.name,
          assignedName,
          category,
          size: file.size,
          percent: 0,
          status: 'uploading',
        };

        setUploadTasks((prev) => [...prev, newTask]);

        // Iniciar flujo de subida de este archivo
        (async () => {
          try {
            // Extraer metadata local en paralelo (miniaturas, resolución, duración)
            const metadata = await extractMediaMetadata(file);

            // Determinar MIME Type efectivo y consistente
            const effectiveMime = getEffectiveMimeType(file, category);

            // 1. Obtener Presigned URL
            const presignedUrl = await getPresignedUrl(file.name, effectiveMime);
            if (!presignedUrl) {
              setUploadTasks((prev) =>
                prev.map((t) =>
                  t.id === taskId
                    ? {
                        ...t,
                        status: 'error',
                        errorMessage: 'No se pudo obtener URL prefirmada.',
                      }
                    : t
                )
              );
              return;
            }

            // 2. Subida real a S3 con reporte de porcentaje y MIME Type estricto
            const uploadOk = await uploadToS3WithProgress(
              presignedUrl,
              file,
              effectiveMime,
              (percent) => {
                setUploadTasks((prev) =>
                  prev.map((t) => (t.id === taskId ? { ...t, percent } : t))
                );
              }
            );

            if (!uploadOk) {
              setUploadTasks((prev) =>
                prev.map((t) =>
                  t.id === taskId
                    ? {
                        ...t,
                        status: 'error',
                        errorMessage: 'Falló la transferencia a S3.',
                      }
                    : t
                )
              );
              return;
            }

            // 3. Registrar en backend
            const cleanUrl = presignedUrl.split('?')[0];
            await registerUploadedFile(cleanUrl, email);

            // 4. Marcar tarea como completada
            setUploadTasks((prev) =>
              prev.map((t) =>
                t.id === taskId ? { ...t, percent: 100, status: 'completed' } : t
              )
            );

            // 5. Agregar a FileContext
            const newFileItem: FileItem = {
              id: Math.random().toString(36).substr(2, 9),
              name: assignedName,
              type: category,
              url: cleanUrl,
              preview: metadata.preview,
              size: file.size,
              extension: getFileExtension(file.name),
              duration: metadata.duration,
              resolution: metadata.resolution,
              dimensions: metadata.dimensions,
            };

            addFiles([newFileItem]);

            // Descartar automáticamente la barra de progreso tras 3 segundos
            setTimeout(() => {
              setUploadTasks((prev) => prev.filter((t) => t.id !== taskId));
            }, 3000);
          } catch (error) {
            console.error('Error durante la subida del archivo:', error);
            setUploadTasks((prev) =>
              prev.map((t) =>
                t.id === taskId
                  ? {
                      ...t,
                      status: 'error',
                      errorMessage: 'Ocurrió un error inesperado.',
                    }
                  : t
              )
            );
          }
        })();
      }
    },
    [files, email, addFiles]
  );

  // 🔹 Eliminar archivo
  const handleDeleteFile = async (file: FileItem) => {
    try {
      const ok = await deleteFileFromBackend(file.url, email);
      if (!ok) {
        alert('No se pudo eliminar el archivo en el servidor.');
        return;
      }

      // Remover del contexto y re-estandarizar nombres atómicamente
      const remaining = files.filter((f) => f.id !== file.id);
      const reindexed = standardizeFileNames(remaining);
      setFiles(reindexed);
    } catch (err) {
      console.error('Error eliminando archivo:', err);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Encabezado y estadísticas */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#374342]">
          Gestor de Archivos Multimedia
        </h1>
        <p className="text-sm text-[#899B9F] mt-1">
          Sube tus imágenes, videos y audios para asociarlos a tu legado digital.
        </p>
      </div>

      <FileStatsHeader files={files} />

      {/* Alerta de validaciones / rechazos */}
      <ValidationErrorAlert
        errors={validationErrors}
        onDismiss={() => setValidationErrors([])}
      />

      {/* Dropzone interactivo */}
      <FileDropzoneArea onDropFiles={handleDropFiles} />

      {/* Barras de progreso de subida en tiempo real */}
      <UploadProgressList tasks={uploadTasks} />

      {/* Lista de archivos subidos */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#374342]">
            Archivos Registrados ({files.length})
          </h3>
          {loadingInitial && (
            <span className="text-xs text-[#899B9F] animate-pulse">
              Cargando archivos del servidor...
            </span>
          )}
        </div>

        {files.length === 0 && !loadingInitial ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
            <p className="text-[#899B9F] text-sm">
              Aún no has subido archivos. Utiliza el área superior para comenzar.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {files.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onPreview={(f) => setPreviewFile(f)}
                onDelete={handleDeleteFile}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal de previsualización */}
      <FilePreviewModal
        file={previewFile}
        onClose={() => setPreviewFile(null)}
      />
    </div>
  );
}
