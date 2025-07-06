import { useDragDrop } from "../../hooks/useDragDrop";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function Formats (){
    const {
        isConverting,
        conversionComplete,
        files,
    } = useDragDrop();

    return (
        <>
        {!isConverting && !conversionComplete && files.length === 0 && (
        <div className="grid md:grid-cols-4 gap-3 mt-16 mb-16">
            <div className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-all duration-200  hover:border-purple-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-200 to-blue-300 rounded-2xl flex items-center justify-center mx-auto mb-4 drop-shadow-lg">
                <FontAwesomeIcon icon={icons.file} className="text-blue-800 text-2xl drop-shadow-sm" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 font-inter">
                Documents
              </h3>
              <p className="text-gray-600 font-inter text-sm">
                PDF, DOCX, TXT, RTF
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-all duration-200  hover:border-purple-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-green-200 to-emerald-300 rounded-2xl flex items-center justify-center mx-auto mb-4 drop-shadow-lg">
                <FontAwesomeIcon icon={icons.image} className="text-green-800 text-2xl drop-shadow-sm" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 font-inter">
                Images
              </h3>
              <p className="text-gray-600 font-inter text-sm">
                JPG, PNG, WEBP, GIF
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-all duration-200  hover:border-purple-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-200 to-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-4 drop-shadow-lg">
                <FontAwesomeIcon icon={icons.audio} className="text-purple-800 text-2xl drop-shadow-sm" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 font-inter">
                Audio
              </h3>
              <p className="text-gray-600 font-inter text-sm">
                MP3, WAV, AAC, FLAC
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-all duration-200  hover:border-purple-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-red-200 to-red-300 rounded-2xl flex items-center justify-center mx-auto mb-4 drop-shadow-lg">
                <FontAwesomeIcon icon={icons.video} className="text-red-800 text-2xl drop-shadow-sm" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 font-inter">
                Videos
              </h3>
              <p className="text-gray-600 font-inter text-sm">
                MP4, AVI, MOV, MKV
              </p>
            </div>
        </div>
        )}
        </>
    )
}