"use client";
import React from "react";
import { useDragDrop } from "hooks/useDragDrop";
import FileProgressDots from "components/file/FileProgressDots";
import FileUploadActions from "components/file/UploadedFileActions";
import FileDropzone from "components/file/FileDropZone";
import AnimatedFileCard from "components/file/AnimatedFileCard";
import { useFileAnimation } from "hooks/useFileAnimation";
import { AnimatePresence } from "framer-motion";


export default function FileUpload() {
  const {
    files,
    fileInputRef,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleFileSelect,
    getAvailableFormats,
    getFileIcon,
    currentFileIndex,
    setCurrentFileIndex,
    isDragging,
    removeFile,
    updateOutputFormat,
    canConvert,
    currentFile,
  } = useDragDrop();

  const {
    direction,
    handlePrev,
    handleNext,
  } = useFileAnimation(files, currentFileIndex, setCurrentFileIndex);

  return (
    <>
      {files.length === 0 ? (
        <FileDropzone
          fileInputRef={fileInputRef}
          handleFileSelect={handleFileSelect}
          handleDragOver={handleDragOver}
          handleDragLeave={handleDragLeave}
          handleDrop={handleDrop}
          isDragging={isDragging}
        />
      ) : (
        <div className="space-y-8">
          {/* File Cards Navigation */}
          <div className="flex items-center justify-center gap-6 mb-8 relative min-h-[440px]">
            <button
              onClick={handlePrev}
              disabled={currentFileIndex === 0}
              className="w-12 h-12 rounded-2xl border-2 border-gray-300 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <i className="fas fa-chevron-left text-gray-600"></i>
            </button>

            <AnimatePresence mode="wait" initial={false}>
                <AnimatedFileCard
                    key={currentFile?.id}
                    file={currentFile}
                    direction={direction}
                    fileIcon={getFileIcon(currentFile.file.type)}
                    outputFormat={currentFile.outputFormat}
                    availableFormats={getAvailableFormats(currentFile.file.type)}
                    onRemove={() => removeFile(currentFileIndex)}
                    onFormatChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    updateOutputFormat(currentFileIndex, e.target.value)
                    }
                />
            </AnimatePresence>

            <button
              onClick={handleNext}
              disabled={currentFileIndex === files.length - 1}
              className="w-12 h-12 rounded-2xl border-2 border-gray-300 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <i className="fas fa-chevron-right text-gray-600"></i>
            </button>
          </div>

          {/* File Progress Dots */}
          <FileProgressDots
            files={files}
            currentFileIndex={currentFileIndex}
            setCurrentFileIndex={setCurrentFileIndex}
          />

          {/* Action Buttons */}
          <FileUploadActions
            fileInputRef={fileInputRef}
            handleFileSelect={handleFileSelect}
            canConvert={canConvert}
            files={files}
            onConvert={() => console.log("Converting files...")}
          />
        </div>
      )}
    </>
  );
}