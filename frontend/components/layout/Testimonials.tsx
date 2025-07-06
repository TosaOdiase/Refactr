import { useDragDrop } from "../../hooks/useDragDrop";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function Testimonials() {
    const {
        isConverting,
        conversionComplete,
        files,
    } = useDragDrop();

    return (
        <>
        {!isConverting && !conversionComplete && files.length === 0 && (
        <section id="testimonials" className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 font-inter drop-shadow-sm">
                Loved by{" "}
                <span className="bg-purple-200 px-2 py-1 rounded-lg font-medium text-gray-900 drop-shadow-sm">
                  Thousands
                </span>{" "}
                of Users
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto font-inter leading-relaxed">
                See what our users are saying about their experience with
                Refactr
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={icons.star} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 font-inter leading-relaxed mb-6 text-lg">
                  "This is exactly what I needed! Converting files locally means
                  I don't have to worry about privacy. Super easy to
                  use."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold font-inter">SM</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 font-inter">
                      Sarah Mitchell
                    </h4>
                    <p className="text-gray-600 font-inter text-sm">
                      Graphic Designer
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(4)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={icons.star} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 font-inter leading-relaxed mb-6 text-lg">
                  "I convert hundreds of files weekly for my clients. The batch
                  processing feature saves me hours of work. Absolutely love
                  it!"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold font-inter">MJ</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 font-inter">
                      Mike Johnson
                    </h4>
                    <p className="text-gray-600 font-inter text-sm">
                      Video Editor
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={icons.star} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 font-inter leading-relaxed mb-6 text-lg">
                  "Finally, a file converter that works on my phone! The
                  interface is clean and it handles everything I throw at it."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold font-inter">AL</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 font-inter">
                      Anna Lee
                    </h4>
                    <p className="text-gray-600 font-inter text-sm">
                      Content Creator
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        )}
        </>
    );
}