import { useRef, useState } from "react";
import type { UploadedFile } from "../types/fileTypes";
import { faFile } from "@fortawesome/free-regular-svg-icons";
import {
  faImage,
  faVideo,
  faAudio,
  faFilePdf,
  faFileWord,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  ACCEPTED_IMAGE_FORMATS,
  ACCEPTED_DOC_FORMATS,
  ACCEPTED_VIDEO_FORMATS,
  ACCEPTED_AUDIO_FORMATS,
} from "../utils/constants";

export function useDragDrop() {
  // Main file state
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
      const newFiles = droppedFiles.map((file) => ({
        file,
        outputFormat: "",
        id: Date.now() + Math.random(),
        status: "pending" as const,
      }));
      setFiles((prev) => [...prev, ...newFiles]);
      if (files.length === 0) {
        setCurrentFileIndex(0);
      }
    }
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    if (currentFileIndex >= newFiles.length) {
      setCurrentFileIndex(Math.max(0, newFiles.length - 1));
    }
  };

  // File input change
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const newFiles = selectedFiles.map((file) => ({
      file,
      outputFormat: "",
      id: Date.now() + Math.random(),
      status: "pending" as const,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    if (files.length === 0) {
      setCurrentFileIndex(0);
    }
  };

  // Get available formats based on file type (using backend-accepted formats)
  const getAvailableFormats = (fileType: string, fileName?: string) => {
    if (fileType.startsWith("image/")) {
      // Get the extension of the uploaded file (e.g., "png")
      const ext = fileName?.split(".").pop()?.toLowerCase();
      return [...ACCEPTED_IMAGE_FORMATS]
        .filter(f => f !== ext)
        .map(f => f.toUpperCase());
    } else if (fileType.startsWith("video/")) {
      const ext = fileName?.split(".").pop()?.toLowerCase();
      return [...ACCEPTED_VIDEO_FORMATS]
        .filter(f => f !== ext)
        .map(f => f.toUpperCase());
    } else if (fileType.startsWith("audio/")) {
      const ext = fileName?.split(".").pop()?.toLowerCase();
      return [...ACCEPTED_AUDIO_FORMATS]
        .filter(f => f !== ext)
        .map(f => f.toUpperCase());
    } else if (
      fileType === "application/pdf" ||
      fileType.includes("document")
    ) {
      const ext = fileName?.split(".").pop()?.toLowerCase();
      return [...ACCEPTED_DOC_FORMATS]
        .filter(f => f !== ext)
        .map(f => f.toUpperCase());
    }
    return [...ACCEPTED_DOC_FORMATS].map(f => f.toUpperCase());
  };

  // Get icon for file type
  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) return faImage;
    if (fileType.startsWith("video/")) return faVideo;
    if (fileType.startsWith("audio/")) return faAudio;
    if (fileType.includes("pdf")) return faFilePdf;
    if (fileType.includes("document")) return faFileWord;
    return faFile;
  };

  const canConvert = files.length > 0 && files.every((f) => !!f.outputFormat);

  // Function to open the file dialog
  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Update output format for a file at a given index
  const updateOutputFormat = (index: number, format: string) => {
    setFiles((prevFiles) =>
      prevFiles.map((file, i) =>
        i === index ? { ...file, outputFormat: format } : file
      )
    );
  };

  // Get the current file based on currentFileIndex
  const currentFile = files[currentFileIndex] || null;

  return {
    files,
    setFiles,
    fileInputRef,
    openFileDialog,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleFileSelect,
    getAvailableFormats,
    getFileIcon,
    currentFileIndex,
    setCurrentFileIndex,
    isDragging,
    setIsDragging,
    removeFile,
    updateOutputFormat,
    canConvert,
    currentFile,
  };
}
