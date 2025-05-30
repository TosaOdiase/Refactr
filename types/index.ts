// Shared TypeScript types for Refactr. Add or extend types for files, tools, and API responses here.

export type ToolName = 'image-converter' | 'document-converter' | 'image-cropper' | 'video-editor';

export type FileMeta = {
  name: string;
  size: number;
  type: string;
}; 