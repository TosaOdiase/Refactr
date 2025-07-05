import {  FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function ConversionPending({ files }) {
  return (
    <div className="text-center">
      <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center mx-auto mb-8 drop-shadow-xl animate-pulse">
        <FontAwesomeIcon icon={icons.spinner} className="text-white text-4xl animate-spin" />
      </div>
      <h3 className="text-3xl font-bold text-gray-900 mb-4 font-inter drop-shadow-sm">
        Converting Your Files...
      </h3>
      <p className="text-lg text-gray-600 font-inter mb-8">
        Please wait while we process your {files.length} file
        {files.length !== 1 ? "s" : ""}
      </p>
      {/* Progress Bar */}
      <div className="max-w-md mx-auto">
        <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-500 to-purple-600 h-full rounded-full animate-pulse"
            style={{ width: "100%" }}
          ></div>
        </div>
      </div>
    </div>
  );
}

