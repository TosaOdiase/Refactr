// frontend/components/FileUploader.tsx
import React, { useRef, useState, useEffect } from 'react';
import { UploadedFile } from '../types/fileTypes';
import { v4 as uuidv4 } from 'uuid';

/**
 * Props for the FileUploader component.
 * @typedef {Object} FileUploaderProps
 * @property {(files: UploadedFile[]) => void} onFilesSelected - Callback when files are selected.
 */

// Move to types folder to handle types
type FileUploaderProps = {
  onFilesSelected: (files: UploadedFile[]) => void;
};

/**
 * FileUploader component.
 * Provides drag-and-drop and button-based file upload functionality.
 * 
 * @param {FileUploaderProps} props - The props for the component.
 * @returns {JSX.Element} The rendered file uploader.
 */
export default function FileUploader({ onFilesSelected }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragCounter = useRef(0);
  const [error, setError] = useState<string | null>(null);

  // Global drag events for highlighting overlay
  useEffect(() => {
    const handleDragEnter = (e: DragEvent) => {
      e.preventDefault();
      dragCounter.current++;
      if (e.dataTransfer && e.dataTransfer.types.includes('Files')) {
        setIsDragging(true);
      }
    };
    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      dragCounter.current--;
      if (dragCounter.current <= 0) {
        setIsDragging(false);
      }
    };
    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.types.includes('Files')) {
        setIsDragging(true);
      }
    };
    const handleDropWindow = (e: DragEvent) => {
      dragCounter.current = 0;
      setIsDragging(false);
    };
    window.addEventListener('dragenter', handleDragEnter);
    window.addEventListener('dragleave', handleDragLeave);
    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('drop', handleDropWindow);
    return () => {
      window.removeEventListener('dragenter', handleDragEnter);
      window.removeEventListener('dragleave', handleDragLeave);
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('drop', handleDropWindow);
    };
  }, []);

  // Helper to create UploadedFile objects, with file size limit
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

  const createUploadedFiles = (fileList: FileList): UploadedFile[] => {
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
      const previewUrl = isImage ? URL.createObjectURL(file) : undefined;
      let iconType: 'image' | 'video' | 'document' = 'document';
      if (isImage) iconType = 'image';
      else if (isVideo) iconType = 'video';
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
    if (oversizedFiles.length > 0) {
      setError(`The following files exceed the 10MB size limit: ${oversizedFiles.join(', ')}`);
    } else {
      setError(null);
    }
    return validFiles;
  };

  // Overlay drag events
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    dragCounter.current = 0;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const uploadedFiles = createUploadedFiles(e.dataTransfer.files);
      if (uploadedFiles.length > 0) setError(null);
      onFilesSelected(uploadedFiles);
    }
  };

  const handleClick = () => {
    setError(null);
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const uploadedFiles = createUploadedFiles(e.target.files);
      if (uploadedFiles.length > 0) setError(null);
      onFilesSelected(uploadedFiles);
    }
  };

  return (
    <>
      {/* Full-screen light gray background and drop target when dragging */}
      {isDragging && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: '#fafbfc', // very light gray
            opacity: 1,
            zIndex: 30,
            pointerEvents: 'all',
            transition: 'background 0.2s',
          }}
          onDrop={handleDrop}
          onDragOver={e => { e.preventDefault(); }}
          onDragLeave={e => { setIsDragging(false); }}
        />
      )}
      {/* Hidden file input */}
      <input
        type="file"
        multiple
        ref={inputRef}
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      {/* Plus button remains visible and functional */}
      <div
        className="flex flex-col items-center justify-center"
        style={{
          background: isDragging ? '#fafbfc' : 'transparent',
          transition: 'background 0.2s',
          position: 'relative',
          zIndex: 20,
        }}
      >
        <button
          type="button"
          className="flex items-center justify-center w-10 h-10 rounded-full mt-2 pb-1.5 bg-blue-500 border  text-white"
          style={{
            fontSize: '2rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            zIndex: 50,
            position: 'relative',
          }}
          onClick={e => {
            e.stopPropagation();
            handleClick();
          }}
        >
          +
        </button>
        {error && (
          <div
            style={{
              marginTop: '1rem',
              color: '#b91c1c', // red-700
              background: '#fee2e2', // red-100
              borderRadius: '0.5rem',
              padding: '0.75rem 1.25rem',
              fontSize: '1rem',
              fontWeight: 500,
              maxWidth: 400,
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}
      </div>
    </>
  );
}