import { useDragDrop } from "../../hooks/useDragDrop";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function Faq() {
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    const {
    isConverting,
    conversionComplete,
    files,
    } = useDragDrop();

    return(
        <>
            {!isConverting && !conversionComplete && files.length === 0 && (
                <section
                id="faq"
                className="bg-gradient-to-br from-gray-50 to-gray-100 py-20"
                >
                    <div className="max-w-4xl mx-auto px-6">
                        <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 font-inter drop-shadow-sm">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-inter leading-relaxed">
                            Everything you need to know about Refactr
                        </p>
                        </div>

                        <div className="space-y-4">
                        {[
                            {
                            question: "How does local file conversion work?",
                            answer:
                                "Refactr uses advanced browser technology to process files directly on your device. Your files never leave your computer, ensuring complete privacy and security. The conversion happens using WebAssembly and modern browser APIs.",
                            },
                            {
                            question: "What file formats are supported?",
                            answer:
                                "We support all major file formats including images (JPG, PNG, WEBP, GIF, BMP), videos (MP4, AVI, MOV, WMV, MKV), audio (MP3, WAV, AAC, FLAC, OGG), and documents (PDF, DOCX, TXT, RTF). More formats are added regularly.",
                            },
                            {
                            question: "Is there a file size limit?",
                            answer:
                                "File size limits depend on your device's capabilities and browser memory. Generally, files up to 500MB work well on most modern devices. For larger files, we recommend using a desktop computer with sufficient RAM.",
                            },
                            {
                            question: "Can I use this on mobile devices?",
                            answer:
                                "Absolutely! Refactr works on all modern browsers including mobile Safari, Chrome, and Firefox. The interface is fully responsive and optimized for touch devices.",
                            },
                            {
                            question: "Do you store my files?",
                            answer:
                                "No, we never store your files. All processing happens locally in your browser, and files are automatically cleared from memory once you're done. We have no access to your files at any point in the process.",
                            },
                            {
                            question: "What browsers are supported?",
                            answer:
                                "Refactr works on all modern browsers including Chrome 80+, Firefox 75+, Safari 13+, and Edge 80+. We recommend using the latest version of your browser for the best experience.",
                            },
                        ].map((faq, index) => (
                            <div
                            key={index}
                            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
                            >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-200"
                            >
                                <h3 className="text-xl font-bold text-gray-900 font-inter pr-4">
                                {faq.question}
                                </h3>
                                <FontAwesomeIcon
                                icon={expandedFaq === index ? icons.chevronUp : icons.chevronDown}
                                className="text-gray-500 text-lg transition-transform duration-200"
                                />
                            </button>
                            {expandedFaq === index && (
                                <div className="px-6 pb-6">
                                <p className="text-gray-700 font-inter leading-relaxed text-lg">
                                    {faq.answer}
                                </p>
                                </div>
                            )}
                            </div>
                        ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    )
}