import { useRef, useState } from "react";
import type { UploadedFile } from "../types/fileTypes";
import { icons } from "../utils/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  ACCEPTED_IMAGE_FORMATS,
  ACCEPTED_DOC_FORMATS,
  ACCEPTED_VIDEO_FORMATS,
  ACCEPTED_AUDIO_FORMATS,
  AllowedDocFormat,
  AllowedImageFormat,
  AllowedVideoFormat,
  AllowedAudioFormat
} from "../utils/constants";

export function useDragDrop() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [convertedFiles, setConvertedFiles] = useState([]);
  const [conversionComplete, setConversionComplete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const getAvailableFormats = (fileType: string, fileName?: string) => {
    const ext = fileName?.split(".").pop()?.toLowerCase();

    if (fileType.startsWith("image/")) {
      return [...ACCEPTED_IMAGE_FORMATS, "pdf"]
        .filter((f) => f !== ext)
        .map((f) => f.toUpperCase());
    }

    if (fileType === "application/pdf") {
      return [...ACCEPTED_DOC_FORMATS, "png", "jpeg", "jpg"]
        .filter((f) => f !== ext)
        .map((f) => f.toUpperCase());
    }

    if (fileType.includes("document")) {
      return [...ACCEPTED_DOC_FORMATS]
        .filter((f) => f !== ext)
        .map((f) => f.toUpperCase());
    }

    if (fileType.startsWith("audio/")) {
      return [...ACCEPTED_AUDIO_FORMATS, ...ACCEPTED_VIDEO_FORMATS]
        .filter((f) => f !== ext)
        .map((f) => f.toUpperCase());
    }

    if (fileType.startsWith("video/")) {
      return [...ACCEPTED_VIDEO_FORMATS, ...ACCEPTED_AUDIO_FORMATS]
        .filter((f) => f !== ext)
        .map((f) => f.toUpperCase());
    }

    return [...ACCEPTED_DOC_FORMATS].map((f) => f.toUpperCase());
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) return icons.image;
    if (fileType.startsWith("video/")) return icons.video;
    if (fileType.startsWith("audio/")) return icons.audio;
    if (fileType.includes("pdf")) return icons.pdf;
    if (
      fileType.includes("msword") ||
      fileType.includes("docx") ||
      fileType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      return icons.word;
    }
    return icons.file;
  };

  const canConvert = files.length > 0 && files.every((f) => !!f.outputFormat);

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const updateOutputFormat = (index: number, format: string) => {
    setFiles((prevFiles) =>
      prevFiles.map((file, i) =>
        i === index ? { ...file, outputFormat: format } : file
      )
    );
  };

  const currentFile = files[currentFileIndex] || null;

  const handleConvert = async () => {
    if (!canConvert) return;
    setIsConverting(true);

    const converted: any[] = [];

    for (const f of files) {
      const formData = new FormData();
      formData.append("files", f.file);
      formData.append("format", f.outputFormat.toLowerCase());

      const format = f.outputFormat.toLowerCase();
      let route = "";

      if (ACCEPTED_IMAGE_FORMATS.includes(format as AllowedImageFormat)) {
        route = "image";
      } else if (ACCEPTED_DOC_FORMATS.includes(format as AllowedDocFormat)) {
        route = "document";
      } else if (ACCEPTED_AUDIO_FORMATS.includes(format as AllowedAudioFormat)) {
        route = "audio";
      } else if (ACCEPTED_VIDEO_FORMATS.includes(format as AllowedVideoFormat)) {
        route = "video";
      } else {
        alert(`Unsupported format for ${f.file.name}`);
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

        // Detect actual returned MIME type
        const contentType = blob.type;
        let extension = format;

        if (contentType === "application/zip") {
          extension = "zip";
        }

        converted.push({
          ...f,
          convertedUrl: url,
          convertedName: `${f.file.name.split(".")[0]}.${extension}`,
          convertedSize: blob.size,
        });

        console.log(`${f.file.name} converted to ${extension} (MIME: ${contentType})`);
      } catch (err) {
        console.error("❌ Failed to convert file:", f.file.name, err);
        alert(`Failed to convert ${f.file.name}`);
      }
    }

    setIsConverting(false);

    if (converted.length === 0) return;

    setConvertedFiles(converted);
    setConversionComplete(true);
  };

  const downloadFile = (file) => {
    const link = document.createElement("a");
    link.href = file.convertedUrl;
    link.download = file.convertedName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(file.convertedUrl), 1000);
  };

  const downloadAll = () => {
    convertedFiles.forEach((file, index) => {
      setTimeout(() => downloadFile(file), index * 300); // stagger downloads
    });
  };

  const startOver = () => {
    convertedFiles.forEach(file => URL.revokeObjectURL(file.convertedUrl)); // cleanup
    setFiles([]);
    setConvertedFiles([]);
    setConversionComplete(false);
    setCurrentFileIndex(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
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
    scrollToSection,
  };
}
