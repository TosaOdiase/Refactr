import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function ConvertedFileButton({ downloadAll, startOver }) {
  return (
    <div className="flex justify-center gap-4">
      <button
        onClick={downloadAll}
        className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl font-inter font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 transform hover:scale-105"
      >
        <FontAwesomeIcon icon={icons.download} className="text-lg" />
        Download All Files
      </button>

      <button
        onClick={startOver}
        className="flex items-center gap-3 px-8 py-4 border-2 border-gray-300 rounded-xl font-inter font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
      >
        <FontAwesomeIcon icon={icons.add} className="text-lg" />
        Convert More Files
      </button>
    </div>
  );
}