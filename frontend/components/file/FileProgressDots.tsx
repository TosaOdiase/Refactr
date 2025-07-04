import React from "react";

export default function FileProgressDots({ files, currentFileIndex, setCurrentFileIndex }) {
  return (
    <div className="flex justify-center gap-3 mb-8">
      {files.map((file, index) => (
        <button
          key={index}
          onClick={() => setCurrentFileIndex(index)}
          className={`w-4 h-4 rounded-full transition-all duration-200 ${
            index === currentFileIndex
              ? "bg-purple-600 scale-125"
              : file.outputFormat
                ? "bg-gray-300 hover:scale-110"
                : "bg-gray-300 hover:scale-110"
          }`}
        />
      ))}
    </div>
  );
}