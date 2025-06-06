'use client';
import '../styles/globals.css';
import FileUploader from '../components/FileUploader';
import { UploadedFile } from '../types/fileTypes';
import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
} from '../components/ui/card';
import { ImageIcon, VideoIcon, FileTextIcon } from 'lucide-react';
import { Carousel } from '../components/ui/carousel';

/**
 * Home page component.
 * Renders the main UI for file upload, including a heading and the FileUploader.
 * 
 * @returns {JSX.Element} The rendered home page.
 */
export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Card enabled if there is at least one uploaded file
  const cardEnabled = uploadedFiles.length > 0;

  /**
   * Handles the files selected via the FileUploader, whether by click or drag-and-drop.
   *
   * @param {UploadedFile[]} files - The list of uploaded files.
   */
  const handleFilesSelected = (files: UploadedFile[]) => {
    // Add new files to the list (avoid duplicates by id)
    setUploadedFiles((prev) => {
      const existingIds = new Set(prev.map(f => f.id));
      return [...prev, ...files.filter(f => !existingIds.has(f.id))];
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {!cardEnabled && (
        <>
          <h1 className="font-readex text-5xl font-bold mb-8"
            style={{ color: 'var(--color-primary)', zIndex: 100 }}>
            Drop your file to transform it
          </h1>
          <FileUploader onFilesSelected={handleFilesSelected} />
        </>
      )}
      {cardEnabled && (
        <div className="w-full flex flex-col items-center gap-4 px-4 mt-24">
          <Carousel>
            {uploadedFiles.map(file => {
              const isExpanded = expandedId === file.id;
              return (
                <Card
                  key={file.id}
                  className={`transition-all duration-200 ${isExpanded ? 'w-[25rem]' : 'w-[20rem]'} min-h-96 rounded-2xl shadow-lg flex flex-col justify-between bg-neutral-25 mx-auto`}
                >
                  <CardHeader className="relative px-4 pt-4 pb-2 flex flex-col items-center">
                    <button
                      type="button"
                      className={`absolute left-3 top-0 h-7 px-3 py-1 text-base font-semibold text-gray-700 bg-neutral-50 rounded-full flex items-center border border-neutral-200 transition-all duration-200 ${isExpanded ? 'w-auto max-w-full whitespace-normal' : 'w-[5rem] overflow-hidden whitespace-nowrap truncate'}`}
                      style={{ minWidth: isExpanded ? undefined : '5rem', zIndex: 2 }}
                      onClick={() => setExpandedId(isExpanded ? null : file.id)}
                    >
                      <span className={`${isExpanded ? '' : 'truncate flex-1'}`}>{file.name}</span>
                    </button>
                    <div className="flex flex-col items-center justify-center w-full flex-1 mt-12">
                      <div className="flex items-center justify-center">
                        {file.iconType === 'image' && <ImageIcon className="w-5 h-5 text-gray-500" />}
                        {file.iconType === 'video' && <VideoIcon className="w-5 h-5 text-gray-500" />}
                        {file.iconType === 'document' && <FileTextIcon className="w-5 h-5 text-gray-500" />}
                        <span className="text-xl font-bold text-gray-900 tracking-wide ml-1">
                          {file.extension.toUpperCase() || file.fileType.split('/')[1]?.toUpperCase() || 'FILE'}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent />
                </Card>
              );
            })}
          </Carousel>
          <div className="flex flex-col items-center justify-center">
            <FileUploader onFilesSelected={handleFilesSelected} />
          </div>
        </div>
      )}
    </div>
  );
}
