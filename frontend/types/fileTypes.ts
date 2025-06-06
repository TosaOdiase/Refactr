// Shared types
export type FileType = 'image' | 'document' | 'video';

// Types for uploaded files
export interface UploadedFile {
  id: string; // unique identifier
  fileType: string; // MIME type
  name: string;
  size: number;
  lastModified: number;
  extension: string;
  originalFile: File;
  previewUrl?: string;
  status?: 'pending' | 'uploading' | 'uploaded' | 'converting' | 'done' | 'error';
  error?: string;
  iconType: 'image' | 'video' | 'document'; // icon type for UI
}