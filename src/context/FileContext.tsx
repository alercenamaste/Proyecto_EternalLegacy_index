import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { FileItem } from '../types';

interface FileContextType {
  files: FileItem[]; // Combinados (para Preview)
  localFiles: FileItem[];
  serverFiles: FileItem[];
  setFiles: (newFiles: FileItem[]) => void;
  addFiles: (newFiles: FileItem[]) => void;           // Agrega a locales
  addServerFiles: (newFiles: FileItem[]) => void;     // Agrega a servidor
  removeFile: (id: string) => void;
  clearFiles: () => void;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export function FileProvider({ children }: { children: ReactNode }) {
  const [localFiles, setLocalFiles] = useState<FileItem[]>([]);
  const [serverFiles, setServerFiles] = useState<FileItem[]>([]);

  const setFiles = useCallback((newFiles: FileItem[]) => {
    setLocalFiles(newFiles);
  }, []);

  const addFiles = useCallback((newFiles: FileItem[]) => {
    setLocalFiles(prev => [...prev, ...newFiles]);
  }, []);

  const addServerFiles = useCallback((newFiles: FileItem[]) => {
    setServerFiles(prev => [...prev, ...newFiles]);
  }, []);

  const removeFile = useCallback((id: string) => {
    setLocalFiles(prev => prev.filter(file => file.id !== id));
    setServerFiles(prev => prev.filter(file => file.id !== id));
  }, []);

  const clearFiles = useCallback(() => {
    setLocalFiles([]);
    setServerFiles([]);
  }, []);

  const files = useMemo(() => [...serverFiles, ...localFiles], [serverFiles, localFiles]);

  const value = useMemo(() => ({
    files,
    localFiles,
    serverFiles,
    setFiles,
    addFiles,        // alias para addLocalFiles
    addServerFiles,
    removeFile,
    clearFiles
  }), [files, localFiles, serverFiles, setFiles, addFiles, addServerFiles, removeFile, clearFiles]);

  return (
    <FileContext.Provider value={value}>
      {children}
    </FileContext.Provider>
  );
}

export const useFiles = () => {
  const context = useContext(FileContext);
  if (!context) {
    throw new Error('useFiles must be used within a FileProvider');
  }
  return context;
};

/* 12-05-2025
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FileItem } from '../types';

interface FileContextType {
  files: FileItem[];
  addFiles: (newFiles: FileItem[]) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export function FileProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<FileItem[]>([]);

  /*const addFiles = (newFiles: FileItem[]) => {
    setFiles(prev => [...prev, ...newFiles]);
  };
  const addFiles = (newFiles: FileItem[]) => {
    setFiles(prev => {
      const updatedFiles = [...prev, ...newFiles];
      console.log('Updated files:', updatedFiles); // Verifica los cambios
      return updatedFiles;
    });
  }

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
  };

  const clearFiles = () => {
    setFiles([]);
  };

  return (
    <FileContext.Provider value={{ files, addFiles, removeFile, clearFiles }}>
      {children}
    </FileContext.Provider>
  );
}

export const useFiles = () => {
  const context = useContext(FileContext);
  if (!context) {
    throw new Error('useFiles must be used within a FileProvider');
  }
  return context;
};
*/