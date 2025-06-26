import { getCachedFileUrl } from './fileCache';

export default function getPreviewUrl(file: File): string | undefined {
  if (
    file.type.startsWith('image/') ||
    file.type.startsWith('video/') ||
    file.type === 'application/pdf'
  ) {
    return getCachedFileUrl(file);
  }
  return undefined;
}

// Cache for PDF URLs to prevent them from being garbage collected
const pdfUrlCache = new Map<string, string>();

// Enhanced function for PDF preview URLs with better caching
export function getPdfPreviewUrl(file: File): string {
  if (file.type !== 'application/pdf') {
    return getPreviewUrl(file) || '';
  }

  // Check if we already have a cached URL for this file
  const fileKey = `${file.name}-${file.size}-${file.lastModified}`;
  if (pdfUrlCache.has(fileKey)) {
    return pdfUrlCache.get(fileKey)!;
  }

  // Create new URL and cache it
  const url = URL.createObjectURL(file);
  pdfUrlCache.set(fileKey, url);

  // Clean up old entries if cache gets too large (keep last 10)
  if (pdfUrlCache.size > 10) {
    const firstKey = pdfUrlCache.keys().next().value;
    const firstUrl = pdfUrlCache.get(firstKey);
    if (firstUrl) {
      URL.revokeObjectURL(firstUrl);
    }
    pdfUrlCache.delete(firstKey);
  }

  return url;
}

// Function to clean up PDF URLs when files are removed
export function cleanupPdfUrl(file: File): void {
  if (file.type === 'application/pdf') {
    const fileKey = `${file.name}-${file.size}-${file.lastModified}`;
    const url = pdfUrlCache.get(fileKey);
    if (url) {
      URL.revokeObjectURL(url);
      pdfUrlCache.delete(fileKey);
    }
  }
}

// New function to create optimized preview URLs
export async function createOptimizedPreviewUrl(
  file: File,
  maxWidth: number = 800,
  maxHeight: number = 600,
  quality: number = 0.8
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    return URL.createObjectURL(file);
  }

  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // Calculate new dimensions while maintaining aspect ratio
      let { width, height } = img;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }

      // Set canvas dimensions
      canvas.width = width;
      canvas.height = height;

      // Draw and compress the image
      ctx?.drawImage(img, 0, 0, width, height);

      // Convert to blob with WebP compression for better performance
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            resolve(url);
          } else {
            // Fallback to JPEG if WebP fails
            canvas.toBlob(
              (jpegBlob) => {
                if (jpegBlob) {
                  const url = URL.createObjectURL(jpegBlob);
                  resolve(url);
                } else {
                  // Final fallback to original
                  resolve(getCachedFileUrl(file));
                }
              },
              'image/jpeg',
              quality
            );
          }
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => {
      // Fallback to original if image loading fails
      resolve(getCachedFileUrl(file));
    };

    img.src = URL.createObjectURL(file);
  });
}

// Function to create very small thumbnails for instant loading
export async function createThumbnailUrl(
  file: File,
  size: number = 150
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    return URL.createObjectURL(file);
  }

  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // Calculate thumbnail dimensions
      let { width, height } = img;
      const aspectRatio = width / height;

      if (width > height) {
        width = size;
        height = size / aspectRatio;
      } else {
        height = size;
        width = size * aspectRatio;
      }

      // Set canvas dimensions
      canvas.width = size;
      canvas.height = size;

      // Center the image in the square canvas
      const offsetX = (size - width) / 2;
      const offsetY = (size - height) / 2;

      // Draw and compress the thumbnail
      ctx?.drawImage(img, offsetX, offsetY, width, height);

      // Convert to blob with WebP compression for speed
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            resolve(url);
          } else {
            // Fallback to JPEG if WebP fails
            canvas.toBlob(
              (jpegBlob) => {
                if (jpegBlob) {
                  const url = URL.createObjectURL(jpegBlob);
                  resolve(url);
                } else {
                  // Final fallback to original
                  resolve(getCachedFileUrl(file));
                }
              },
              'image/jpeg',
              0.6 // Lower quality for faster loading
            );
          }
        },
        'image/webp',
        0.6 // Lower quality for faster loading
      );
    };

    img.onerror = () => {
      // Fallback to original if image loading fails
      resolve(getCachedFileUrl(file));
    };

    img.src = URL.createObjectURL(file);
  });
}
