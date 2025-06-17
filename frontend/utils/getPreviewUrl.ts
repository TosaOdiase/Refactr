export default function getPreviewUrl(file: File): string | undefined {
  if (
    file.type.startsWith('image/') ||
    file.type.startsWith('video/') ||
    file.type === 'application/pdf'
  ) {
    return URL.createObjectURL(file);
  }
  return undefined;
}
