import { useDragDrop } from "../../hooks/useDragDrop";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function Footer() {
    const {
        isConverting,
        conversionComplete,
        files,
    } = useDragDrop();

    return (
        <>
        {!isConverting && !conversionComplete && files.length === 0 && (
        <footer className="bg-gray-900 text-white py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center">
                    <FontAwesomeIcon icon={icons.refactr} className="text-white text-lg" />
                  </div>
                  <h3 className="text-xl font-bold font-inter">Refactr</h3>
                </div>
                <p className="text-gray-400 font-inter leading-relaxed">
                  The fastest, most secure way to convert files.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-4 font-inter">Product</h4>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#features"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      API
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Integrations
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-4 font-inter">Support</h4>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#faq"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Contact
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Status
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-4 font-inter">Company</h4>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Blog
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                    >
                      Terms
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 font-inter">
                © 2025 Refactr. All rights reserved.
              </p>
              <div className="flex items-center gap-6 mt-4 md:mt-0">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <i className="fab fa-github text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white font-inter transition-colors duration-200"
                >
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
              </div>
            </div>
          </div>
        </footer>
        )}
        </>
    )
}