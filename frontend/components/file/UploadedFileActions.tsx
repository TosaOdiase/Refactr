import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function UploadedFileActions({
  fileInputRef,
  handleFileSelect,
  canConvert,
  files,
  onConvert,
}) {
  return (
    <div className="flex justify-center gap-4">
      <button
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center gap-3 px-8 py-4 border-2 border-gray-300 rounded-xl font-inter font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
      >
        <FontAwesomeIcon icon={icons.add} className="text-lg" />
        Add More Files
      </button>
      <button
        onClick={canConvert ? onConvert : undefined}
        disabled={!canConvert}
        className={`px-10 py-4 rounded-xl font-inter font-bold text-lg transition-all duration-200 ${
          canConvert
            ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 transform hover:scale-105"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        Convert {files.length} File{files.length !== 1 ? "s" : ""}
      </button>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        className="hidden"
        accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
        multiple
      />
    </div>
  );
}