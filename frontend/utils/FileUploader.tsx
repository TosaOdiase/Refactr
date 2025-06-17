// frontend/components/FileUploader.tsx
import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useState,
  useEffect,
} from 'react';
import { UploadedFile } from '../types/fileTypes';
import { createUploadedFiles } from '../utils/createUploadedFiles'; // ✅ utility import

// Props definition
export type FileUploaderProps = {
  onFilesSelected: (files: UploadedFile[]) => void;
};

export type FileUploaderHandle = {
  openFileDialog: () => void;
};

/**
 * FileUploader component
 * - Only handles file input and file selection logic
 * - Exposes openFileDialog via ref
 */
const FileUploader = forwardRef<FileUploaderHandle, FileUploaderProps>(
  ({ onFilesSelected }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const dragCounter = useRef(0);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useImperativeHandle(ref, () => ({
      openFileDialog: () => {
        setError(null);
        inputRef.current?.click();
      },
    }));

    // 🟡 Register global drag events for file drop UX
    useEffect(() => {
      const handleDragEnter = (e: DragEvent) => {
        e.preventDefault();
        dragCounter.current++;
        if (e.dataTransfer?.types.includes('Files')) setIsDragging(true);
      };

      const handleDragLeave = (e: DragEvent) => {
        e.preventDefault();
        dragCounter.current--;
        if (dragCounter.current <= 0) setIsDragging(false);
      };

      const handleDragOver = (e: DragEvent) => {
        e.preventDefault();
      };

      const handleDropWindow = () => {
        dragCounter.current = 0;
        setIsDragging(false);
      };

      // Register listeners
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

    // 🟢 Handle dropped files
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      dragCounter.current = 0;

      if (e.dataTransfer.files.length > 0) {
        const uploaded = createUploadedFiles(e.dataTransfer.files, setError);
        if (uploaded.length > 0) onFilesSelected(uploaded);
      }
    };

    // 🔵 Handle manual file selection
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.length) {
        const uploaded = createUploadedFiles(e.target.files, setError);
        if (uploaded.length > 0) onFilesSelected(uploaded);
      }
    };

    return (
      <>
        {/* Drop background overlay */}
        {isDragging && (
          <div
            className="fixed top-0 left-0 w-screen h-screen bg-gray-100 z-30"
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={() => setIsDragging(false)}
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

        {/* Error message */}
        {error && (
          <div className="mt-4 text-red-600 bg-red-100 px-4 py-2 rounded-lg text-sm max-w-md text-center">
            {error}
          </div>
        )}
      </>
    );
  }
);

FileUploader.displayName = 'FileUploader';
export default FileUploader;
