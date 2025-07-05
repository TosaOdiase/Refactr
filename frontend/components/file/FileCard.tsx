import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {icons} from "../../utils/icons";
import { useDragDrop } from "hooks/useDragDrop";

export default function FileCard({
  file,
  fileIcon,
  outputFormat,
  availableFormats,
  onFormatChange,
  onRemove,
}) {
  const { getFileIcon } = useDragDrop();
  const fileIconClass = getFileIcon(file.file.type);

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 w-[420px] relative">
      <button
        onClick={onRemove}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 hover:bg-red-100 flex items-center justify-center text-gray-500 hover:text-red-600 transition-all duration-200"
      >
        <FontAwesomeIcon icon={icons.delete} className="text-sm" />
      </button>
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <FontAwesomeIcon icon={fileIconClass} className="text-purple-600 text-3xl" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 font-inter truncate">
          {file.file.name}
        </h3>
        <p className="text-sm text-gray-500 font-inter">
          {file.file.type.split("/")[1]?.toUpperCase() || "FILE"} • {(file.file.size / 1024 / 1024).toFixed(2)} MB
        </p>
      </div>
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-4 font-inter">
          Convert to:
        </label>
        <select
          value={outputFormat}
          onChange={onFormatChange}
          className="w-full p-4 border-2 border-gray-300 rounded-xl font-inter bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-lg"
        >
          <option value="">Select format...</option>
          {availableFormats.map((format) => (
            <option key={format} value={format}>
              {format}
            </option>
          ))}
        </select>
      </div>
      {outputFormat && (
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
          <div className="flex items-center gap-3">
            <i className="fas fa-check-circle text-green-600 text-lg"></i>
            <span className="text-sm font-semibold text-green-900 font-inter">
              Ready to convert to {outputFormat}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}