// utils/fileUtils.ts
import { v4 as uuidv4 } from 'uuid';
import { UploadedFile } from '@/types/fileTypes';
import getPreviewUrl from './getPreviewUrl';

export const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const createUploadedFiles = (
  fileList: FileList,
  setError?: (error: string | null) => void
): UploadedFile[] => {
  const validFiles: UploadedFile[] = [];
  const oversizedFiles: string[] = [];

  Array.from(fileList).forEach((file) => {
    if (file.size > MAX_FILE_SIZE) {
      oversizedFiles.push(file.name);
      return;
    }

    const extension = file.name.split('.').pop() || '';
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');
    const previewUrl = getPreviewUrl(file);
    const iconType: 'image' | 'video' | 'document' = isImage
      ? 'image'
      : isVideo
      ? 'video'
      : 'document';

    validFiles.push({
      id: uuidv4(),
      fileType: file.type,
      name: file.name,
      size: file.size,
      lastModified: file.lastModified,
      extension,
      originalFile: file,
      previewUrl,
      status: 'pending',
      iconType,
    });
  });

  if (setError) {
    setError(
      oversizedFiles.length > 0
        ? `The following files exceed the 10MB limit: ${oversizedFiles.join(
            ', '
          )}`
        : null
    );
  }

  return validFiles;
};
