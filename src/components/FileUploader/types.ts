export type FileCategory = 'image' | 'video' | 'audio';

export interface UploadProgressTask {
  id: string;
  fileName: string;
  assignedName: string;
  category: FileCategory;
  size: number;
  percent: number;
  status: 'uploading' | 'completed' | 'error';
  errorMessage?: string;
}

export interface ValidationErrorItem {
  fileName: string;
  reason: string;
}
