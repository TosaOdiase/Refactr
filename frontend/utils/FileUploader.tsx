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
  onFilesSelected: (files: FileList) => void | Promise<void>;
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
        inputRef.current?.click();
      },
    }));

    // Handle clicking anywhere to dismiss error
    const handleClickToDismiss = () => {
      setError(null);
    };

    // Auto-dismiss error after 3 seconds
    useEffect(() => {
      if (error) {
        const timer = setTimeout(() => {
          setError(null);
        }, 3000);

        return () => clearTimeout(timer);
      }
    }, [error]);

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
        onFilesSelected(e.dataTransfer.files);
      }
    };

    // 🔵 Handle manual file selection
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.length) {
        onFilesSelected(e.target.files);
      }
      if (inputRef.current) {
        inputRef.current.value = '';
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

        {/* Error overlay - dismissible by clicking anywhere */}
        {error && (
          <div
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[400] bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-center shadow-lg cursor-pointer"
            onClick={handleClickToDismiss}
            style={{
              backgroundColor: '#fef2f2',
              borderColor: '#fecaca',
              color: '#dc2626',
            }}
          >
            <p
              className="text-red-600 text-sm font-medium"
              style={{ color: '#dc2626' }}
            >
              {error}
            </p>
          </div>
        )}
      </>
    );
  }
);

FileUploader.displayName = 'FileUploader';
export default FileUploader;
