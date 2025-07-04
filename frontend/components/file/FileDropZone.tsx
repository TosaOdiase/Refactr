import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

interface FileDropzoneProps {
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  handleDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  handleDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  isDragging: boolean;
}

export default function FileDropzone({
  fileInputRef,
  handleFileSelect,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  isDragging,
}: FileDropzoneProps) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl shadow-sm border border-gray-200 mb-8 p-8 max-w-3xl mx-auto">
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        className="hidden"
        accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
        multiple
      />

      <div
        className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
          isDragging
            ? "border-purple-400 bg-purple-50 scale-105"
            : "border-gray-300 hover:border-purple-300 hover:bg-purple-50/50"
        }`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6 drop-shadow-lg">
          <FontAwesomeIcon icon={icons.upload} className="text-white text-3xl drop-shadow-sm" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3 font-inter drop-shadow-sm">
          Drop your files here
        </h3>
        <p className="text-lg text-gray-600 font-inter mb-2">
          or{" "}
          <span className="text-gray-900 font-semibold drop-shadow-sm">
            click to browse
          </span>
        </p>
        <p className="text-sm text-gray-500 font-inter">
          Supports images, videos, audio, and documents • Multiple files allowed
        </p>
      </div>
    </div>
  );
}