import { useRef, useState } from "react";
import type { UploadedFile } from "../types/fileTypes";
import { icons } from "../utils/icons";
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
  const [isConverting, setIsConverting] = useState(false);
  const [convertedFiles, setConvertedFiles] = useState([]);
  const [conversionComplete, setConversionComplete] = useState(false);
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
    if (fileType.startsWith("image/")) return icons.image;
    if (fileType.startsWith("video/")) return icons.video;
    if (fileType.startsWith("audio/")) return icons.audio;
    if (fileType.includes("pdf")) return icons.pdf;
    if (fileType.includes("document")) return icons.word;
    return icons.file;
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

  const handleConvert = async () => {
    if (!canConvert) return;
    setIsConverting(true);

    const converted: any[] = [];

    for (const f of files) {
      const formData = new FormData();
      formData.append("files", f.file);
      formData.append("format", f.outputFormat.toLowerCase());

      // Determine route
      const fileType = f.file.type;
      let route = "";

      if (fileType.startsWith("image/")) {
        route = "image";
      } else if (
        fileType.startsWith("application/") ||
        fileType.includes("document") ||
        fileType === "application/pdf"
      ) {
        route = "document";
      } else {
        alert(`Unsupported file type: ${f.file.name}`);
        continue;
      }

      try {
        const res = await fetch(`http://localhost:4000/api/${route}/convert`, {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Conversion failed");

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);

        converted.push({
          ...f,
          convertedUrl: url,
          convertedName: `${f.file.name.split(".")[0]}.${f.outputFormat.toLowerCase()}`,
          convertedSize: blob.size,
        });
      } catch (err) {
        console.error("Failed to convert file:", f.file.name, err);
        alert(`Failed to convert ${f.file.name}`);
      }
    }
    if (converted.length === 0) {
        // If no files converted, redirect to homepage
        window.location.href = "/";
        return;
    }
    setConvertedFiles(converted);
    setConversionComplete(true);
    setIsConverting(false);
  };

  const downloadFile = (file) => {
    const link = document.createElement("a");
    link.href = file.convertedUrl;
    link.download = file.convertedName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAll = () => {
    convertedFiles.forEach((file) => {
      setTimeout(() => downloadFile(file), 100);
    });
  };

  const startOver = () => {
    setFiles([]);
    setConvertedFiles([]);
    setConversionComplete(false);
    setCurrentFileIndex(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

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
    handleConvert,
    convertedFiles,
    isConverting,
    conversionComplete,
    downloadFile,
    downloadAll,
    startOver,
  };
}

