'use client';
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

// Dropzone component: Reusable drag-and-drop file upload for Refactr tools. Use in tool UIs to handle file uploads.
// Props: onDrop (callback), accept (MIME types), multiple, maxFiles, maxSize.

type DropzoneProps = {
  onDrop: (acceptedFiles: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number;
};

export default function Dropzone({ onDrop, accept, multiple = true, maxFiles = 10, maxSize = 25 * 1024 * 1024 }: DropzoneProps) {
  const handleDrop = useCallback((acceptedFiles: File[]) => {
    onDrop(acceptedFiles);
  }, [onDrop]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    accept,
    multiple,
    maxFiles,
    maxSize,
  });

  return (
    <div {...getRootProps()} className={`border-2 border-dashed rounded p-6 text-center cursor-pointer transition-colors ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'}`}>
      <input {...getInputProps()} />
      <p className="text-gray-600">Drag & drop files here, or click to select</p>
      <p className="text-xs text-gray-400 mt-2">Max {maxFiles} files, {maxSize / (1024 * 1024)}MB each</p>
    </div>
  );
} 