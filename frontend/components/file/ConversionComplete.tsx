import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function ConversionComplete({
  convertedFiles = [],
  getFileIcon,
  downloadFile,
}) {
  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 drop-shadow-xl">
          <FontAwesomeIcon icon={icons.check} className="text-white text-4xl drop-shadow-sm" />
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-3 font-inter drop-shadow-sm">
          Conversion Complete!
        </h3>
        <p className="text-lg text-gray-600 font-inter">
          Your {convertedFiles.length} file
          {convertedFiles.length !== 1 ? "s have" : " has"} been successfully converted
        </p>
      </div>

      {/* Converted Files List */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl shadow-sm border border-gray-200 p-8">
        <div className="space-y-4">
          {convertedFiles.map((file) => (
            <div
              key={file.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 flex items-center justify-between hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={getFileIcon(file.file.type)}
                    className="text-purple-600 text-xl"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 font-inter drop-shadow-sm">
                    {file.convertedName}
                  </h4>
                  <p className="text-sm text-gray-500 font-inter">
                    {file.outputFormat} • {(file.convertedSize / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={() => downloadFile(file)}
                className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-xl font-inter font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 transform hover:scale-105"
              >
                <FontAwesomeIcon icon={icons.download} className="text-lg" />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
