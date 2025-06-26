// utils/fileUtils.ts
import { v4 as uuidv4 } from 'uuid';
import { UploadedFile } from '@/types/fileTypes';
import getPreviewUrl, { createOptimizedPreviewUrl } from './getPreviewUrl';

export const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const createUploadedFiles = async (
  fileList: FileList,
  setError?: (error: string | null) => void
): Promise<UploadedFile[]> => {
  const validFiles: UploadedFile[] = [];
  const oversizedFiles: string[] = [];

  // Process files sequentially to avoid overwhelming the browser
  for (const file of Array.from(fileList)) {
    if (file.size > MAX_FILE_SIZE) {
      oversizedFiles.push(file.name);
      continue;
    }

    const extension = file.name.split('.').pop() || '';
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    // Use optimized preview URLs for images, universal cache for all
    let previewUrl: string | undefined;
    if (isImage) {
      try {
        previewUrl = await createOptimizedPreviewUrl(file, 800, 600, 0.8);
      } catch (error) {
        // Fallback to universal cache
        previewUrl = getPreviewUrl(file);
      }
    } else {
      previewUrl = getPreviewUrl(file);
    }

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
  }

  if (setError) {
    const errorMessage =
      oversizedFiles.length > 0
        ? `The following files exceed the 10MB limit: ${oversizedFiles.join(
            ', '
          )}`
        : null;
    setError(errorMessage);
  }

  return validFiles;
};
