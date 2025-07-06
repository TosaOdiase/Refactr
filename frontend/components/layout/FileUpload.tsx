"use client";
import React from "react";
import { useDragDrop } from "hooks/useDragDrop";
import FileProgressDots from "components/file/FileProgressDots";
import UploadedFileButton from "components/file/UploadedFileButton";
import FileDropzone from "components/file/FileDropZone";
import AnimatedFileCard from "components/file/AnimatedFileCard";
import { useFileAnimation } from "hooks/useFileAnimation";
import { AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";
import ConversionPending from "components/file/ConversionPending";
import ConversionComplete from "components/file/ConversionComplete";
import ConvertedFileButton from "components/file/ConvertedFileButton";

export default function FileUpload() {
  const {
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
  } = useDragDrop();

  const {
    direction,
    handlePrev,
    handleNext,
  } = useFileAnimation(files, currentFileIndex, setCurrentFileIndex);

  return (
    <>
      {files.length === 0 && !isConverting && !conversionComplete ? (
        <FileDropzone
          fileInputRef={fileInputRef}
          handleFileSelect={handleFileSelect}
          handleDragOver={handleDragOver}
          handleDragLeave={handleDragLeave}
          handleDrop={handleDrop}
          isDragging={isDragging}
        />
      ) : isConverting ? (
        <ConversionPending files={files} />
      ) : conversionComplete ? (
        <div className="space-y-8">
          <ConversionComplete
            convertedFiles={convertedFiles}
            getFileIcon={getFileIcon}
            downloadFile={downloadFile}
          />
          <ConvertedFileButton downloadAll={downloadAll} startOver={startOver} />
        </div>
      ) : (
        <div className="space-y-8">
          {/* File Cards Navigation */}
          <div className="flex items-center justify-center gap-6 mb-8 relative min-h-[440px]">
            {/* Left arrow button*/}
            <button
              onClick={handlePrev}
              disabled={currentFileIndex === 0}
              className="w-12 h-12 rounded-2xl border-2 border-gray-300 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <FontAwesomeIcon icon={icons.leftArrow} className="text-gray-600" />
            </button>

            {/* File Card with sliding animation */}
            <AnimatePresence mode="wait" initial={false}>
              <AnimatedFileCard
                key={currentFile?.id}
                file={currentFile}
                direction={direction}
                fileIcon={getFileIcon(currentFile.file.type)}
                outputFormat={currentFile.outputFormat}
                availableFormats={getAvailableFormats(currentFile.file.type, currentFile.file.name)}
                onRemove={() => removeFile(currentFileIndex)}
                onFormatChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  updateOutputFormat(currentFileIndex, e.target.value)
                }
              />
            </AnimatePresence>

            {/* Right arrow button */}
            <button
              onClick={handleNext}
              disabled={currentFileIndex === files.length - 1}
              className="w-12 h-12 rounded-2xl border-2 border-gray-300 flex items-center justify-center hover:bg-purple-50 hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <FontAwesomeIcon icon={icons.rightArrow} className="text-gray-600" />
            </button>
          </div>

          {/* File Progress Dots */}
          <FileProgressDots
            files={files}
            currentFileIndex={currentFileIndex}
            setCurrentFileIndex={setCurrentFileIndex}
          />

          {/* Action Buttons */}
          <UploadedFileButton
            fileInputRef={fileInputRef}
            handleFileSelect={handleFileSelect}
            canConvert={canConvert}
            files={files}
            onConvert={handleConvert}
          />
        </div>
      )}
    </>
  );
}