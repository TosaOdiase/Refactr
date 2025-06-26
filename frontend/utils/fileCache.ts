type FileCacheEntry = {
  url: string;
  file: File;
};

const fileCache = new Map<string, FileCacheEntry>();

function getFileKey(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}-${file.type}`;
}

export function getCachedFileUrl(file: File): string {
  const key = getFileKey(file);
  if (fileCache.has(key)) {
    return fileCache.get(key)!.url;
  }
  const url = URL.createObjectURL(file);
  fileCache.set(key, { url, file });
  // Optionally limit cache size
  if (fileCache.size > 20) {
    const firstKey = fileCache.keys().next().value;
    URL.revokeObjectURL(fileCache.get(firstKey)!.url);
    fileCache.delete(firstKey);
  }
  return url;
}

export function cleanupFileUrl(file: File) {
  const key = getFileKey(file);
  const entry = fileCache.get(key);
  if (entry) {
    URL.revokeObjectURL(entry.url);
    fileCache.delete(key);
  }
}
