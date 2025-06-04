'use client';
import '../styles/globals.css';
import FileUploader from '../components/FileUploader';
import { UploadedFile } from '../types/fileTypes';

/**
 * Home page component.
 * Renders the main UI for file upload, including a heading and the FileUploader.
 * 
 * @returns {JSX.Element} The rendered home page.
 */
export default function Home() {
  /**
   * Handles the files selected via the FileUploader.
   *
   * @param {UploadedFile[]} files - The list of uploaded files.
   */
  const handleFilesSelected = (files: UploadedFile[]) => {
    // Example: Group files by type for modular converter logic
    const filesByType = files.reduce((acc, file) => {
      const ext = file.extension.toLowerCase();
      if (!acc[ext]) acc[ext] = [];
      acc[ext].push(file);
      return acc;
    }, {} as Record<string, UploadedFile[]>);
    console.log('Grouped files by extension:', filesByType);
    // You can now use filesByType to render or process files modularly
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="font-readex text-5xl font-bold mb-8" 
      style={{ 
        color: 'var(--color-primary)',
        zIndex: 100,
        }}>
        Drop your file to transform it
      </h1>
      <FileUploader onFilesSelected={handleFilesSelected} />
    </div>
  );
}
