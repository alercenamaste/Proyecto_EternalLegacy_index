import React, { useState } from 'react';
import { FileDropzone } from './FileDropzone';
import { FileList } from './FileList';
import { FilePreview } from './FilePreview';
import { useFiles } from '../../context/FileContext';
import { FileItem } from '../../types';

export default function FileUploader() {
  const { files, addFiles, removeFile } = useFiles();
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);

  const getPresignedUrl = async (file: File) => {
    try {
      console.log(`Solicitando URL prefirmada para el archivo: ${file.name}`);
  
      // Hacemos la solicitud al endpoint
      const response = await fetch('http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/upload', { // Asegúrate de usar la URL de tu servidor
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
        }),
      });
  
      // Revisamos el estado de la respuesta
      if (!response.ok) {
        console.error('Error en la respuesta del servidor:', response.status, response.statusText);
        return null;
      }
  
      const data = await response.json();
      alert(`Error en la respuesta del servidor: ${response.status} - ${response.statusText}`);
      console.log('Respuesta del servidor:', data);
  
      // Si la respuesta tiene la URL, la retornamos
      if (data.url) {
        console.log('URL prefirmada obtenida:', data.url);
        return data.url;
      } else {
        console.error('No se obtuvo la URL prefirmada en la respuesta:', data);
        return null;
      }
    } catch (error) {
      console.error('Error al obtener URL prefirmada:', error);
      return null;
    }
  };
  

  const handleFileUpload = async (acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(async (file) => {
      const presignedUrl = await getPresignedUrl(file);
       
 // Emitir un mensaje antes de intentar subir el archivo
 console.log(`antes del if`);

      if (presignedUrl) {
        
       // Emitir un mensaje antes de intentar subir el archiv
        console.log(`Intentando subir el archivo ${file.name} a ${presignedUrl.split('?')[0]}`);

        // Subir el archivo a S3 usando la URL prefirmada
        const uploadResponse = await fetch(presignedUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': file.type,
          },
          body: file,
        });

        if (uploadResponse.ok) {
          // Si la carga fue exitosa, agrega el archivo a la lista
          console.log(`Archivo ${file.name} subido exitosamente a ${presignedUrl.split('?')[0]}`);
          const newFile: FileItem = {
            id: Math.random().toString(36).substr(2, 9),
            name: file.name,
            type: file.type.split('/')[0] as 'image' | 'video' | 'audio',
            url: presignedUrl.split('?')[0], // Aquí generamos el URL de la vista
          };
          addFiles([newFile]);
        } else {
          console.error('Error al cargar el archivo');
        }
      }
    });

    await Promise.all(newFiles); // Esperar a que todos los archivos se suban
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <FileDropzone onFilesAdded={(newFiles: FileItem[]) => addFiles(newFiles)} /> {/* Aseguramos que el tipo sea FileItem[] */}
      <FileList 
        files={files} 
        onRemove={removeFile} 
        onPreview={setPreviewFile} 
      />
      {previewFile && (
        <FilePreview 
          file={previewFile} 
          onClose={() => setPreviewFile(null)} 
        />
      )}
    </div>
  );
}




/*import React, { useState } from 'react';
import { FileDropzone } from './FileDropzone';
import { FileList } from './FileList';
import { FilePreview } from './FilePreview';
import { useFiles } from '../../context/FileContext';
import { FileItem } from '../../types';

export default function FileUploader() {
  const { files, addFiles, removeFile } = useFiles();
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <FileDropzone onFilesAdded={addFiles} />
      <FileList 
        files={files} 
        onRemove={removeFile} 
        onPreview={setPreviewFile} 
      />
      {previewFile && (
        <FilePreview 
          file={previewFile} 
          onClose={() => setPreviewFile(null)} 
        />
      )}
    </div>
  );
}*/