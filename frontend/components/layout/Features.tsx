import { useDragDrop } from "../../hooks/useDragDrop";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function Features(){
    const {
        isConverting,
        conversionComplete,
        files,
    } = useDragDrop();

    return (
        <>
        {!isConverting && !conversionComplete && files.length === 0 && (
        <section id="features" className="py-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 font-inter drop-shadow-sm">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-transparent bg-clip-text drop-shadow-lg">
                  Refactr?
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto font-inter leading-relaxed">
                Experience the fastest, most secure way to convert your files.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-3xl flex items-center justify-center mx-auto mb-6 drop-shadow-xl">
                  <FontAwesomeIcon icon={icons.shield} className="text-yellow-800 text-3xl drop-shadow-sm" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-inter drop-shadow-sm">
                  100% Secure & Private
                </h3>
                <p className="text-gray-600 font-inter leading-relaxed text-lg">
                  Your files never leave your device. All processing happens
                  locally in your browser for maximum privacy and security.
                </p>
              </div>

              <div className="text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-br from-green-200 to-emerald-300 rounded-3xl flex items-center justify-center mx-auto mb-6 drop-shadow-xl">
                  <FontAwesomeIcon icon={icons.lightning} className="text-green-800 text-3xl drop-shadow-sm" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-inter drop-shadow-sm">
                  Lightning Fast
                </h3>
                <p className="text-gray-600 font-inter leading-relaxed text-lg">
                  No uploads, no waiting. Convert files instantly using your
                  device's processing power for maximum speed.
                </p>
              </div>

              <div className="text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-200 to-purple-300 rounded-3xl flex items-center justify-center mx-auto mb-6 drop-shadow-xl">
                  <FontAwesomeIcon icon={icons.wand} className="text-purple-800 text-3xl drop-shadow-sm" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-inter drop-shadow-sm">
                  Universal Support
                </h3>
                <p className="text-gray-600 font-inter leading-relaxed text-lg">
                  Convert between all popular formats: images, videos, audio,
                  and documents. One tool for all your needs.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-200 to-blue-300 rounded-3xl flex items-center justify-center mx-auto mb-6 drop-shadow-xl">
                  <FontAwesomeIcon icon={icons.stack} className="text-blue-800 text-3xl drop-shadow-sm" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-inter drop-shadow-sm">
                  Batch Processing
                </h3>
                <p className="text-gray-600 font-inter leading-relaxed text-lg">
                  Convert multiple files at once. Upload dozens of files and
                  convert them all with a single click.
                </p>
              </div>

              <div className="text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-br from-red-200 to-red-300 rounded-3xl flex items-center justify-center mx-auto mb-6 drop-shadow-xl">
                  <FontAwesomeIcon icon={icons.phone} className="text-red-800 text-3xl drop-shadow-sm" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-inter drop-shadow-sm">
                  Works Everywhere
                </h3>
                <p className="text-gray-600 font-inter leading-relaxed text-lg">
                  Use on any device - desktop, tablet, or mobile. No downloads
                  or installations required.
                </p>
              </div>

              <div className="text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-200 to-indigo-300 rounded-3xl flex items-center justify-center mx-auto mb-6 drop-shadow-xl">
                  <FontAwesomeIcon icon={icons.compress} className="text-indigo-800 text-3xl drop-shadow-sm" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-inter drop-shadow-sm">
                  Smart Compression
                </h3>
                <p className="text-gray-600 font-inter leading-relaxed text-lg">
                  Automatically optimize file sizes while maintaining quality.
                  Perfect balance of size and clarity.
                </p>
              </div>
            </div>
          </section>
        )}
        </>
    )
}