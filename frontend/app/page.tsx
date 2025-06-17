'use client';
import '../styles/globals.css';
import React, { useState, useCallback, useEffect } from 'react';
import { UploadedFile } from '../types/fileTypes';
import { createUploadedFiles } from '../utils/createUploadedFiles';
import FileUploader, { FileUploaderHandle } from '../utils/FileUploader';
import { ConvertButton } from '../components/buttons/ConvertButton';
import { FileCard, CardHeader, CardContent } from '../components/ui/fileCard';
import ToolButtons from '../components/buttons/toolButtons';
import { Carousel } from '../components/ui/carousel';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ImageIcon,
  VideoIcon,
  FileTextIcon,
  X,
  Eye,
  ArrowRight,
  Pencil,
  ArrowLeft,
  Minimize2,
  Maximize2,
} from 'lucide-react';
import { cn } from '@/components/ui/shadowCn';
import { buttonVariants } from '@/components/ui/button';
import { AddFileButton } from '../components/buttons/addFileButton';
import { PreviewCardButtons } from '../components/ui/previewCardButtons';
import PreviewView from '../components/preview/PreviewView';
import ConvertedView from '../components/preview/ConvertedView';

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedTools, setSelectedTools] = useState<
    Record<string, string | null>
  >({});
  const [isDragging, setIsDragging] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  const [isApplying, setIsApplying] = useState(false);
  const [previewingCard, setPreviewingCard] = useState<string | null>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [editingConvertedName, setEditingConvertedName] = useState(false);
  const [convertedName, setConvertedName] = useState('');

  // Ref for FileUploader
  const fileUploaderRef = React.useRef<FileUploaderHandle>(null);

  const cardEnabled = uploadedFiles.length > 0;

  // Automatically preview the card if only one card is present
  useEffect(() => {
    if (isApplying && uploadedFiles.length === 1) {
      setPreviewingCard(uploadedFiles[0].id);
    } else if (!isApplying) {
      setPreviewingCard(null);
    }
  }, [isApplying, uploadedFiles]);

  const handleFilesSelected = (files: UploadedFile[]) => {
    setUploadedFiles((prev) => {
      const existingIds = new Set(prev.map((f) => f.id));
      return [...prev, ...files.filter((f) => !existingIds.has(f.id))];
    });
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setDragCounter(0);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = createUploadedFiles(e.dataTransfer.files);
      if (files.length > 0) handleFilesSelected(files);
    }
  }, []);

  const onDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setDragCounter((count) => count + 1);
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragCounter((count) => {
      const newCount = count - 1;
      if (newCount <= 0) setIsDragging(false);
      return newCount;
    });
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-6 h-6 scale-150 mb-1 text-gray-500" />;
      case 'video':
        return <VideoIcon className="w-6 h-6 scale-150 mb-1 text-gray-500" />;
      case 'document':
        return (
          <FileTextIcon className="w-6 h-6 scale-150 mb-1 text-gray-500" />
        );
      default:
        return null;
    }
  };

  const getFileExtension = (file: UploadedFile) => {
    return file.extension
      ? `.${file.extension.toLowerCase()}`
      : file.fileType.split('/')[1]?.toLowerCase() || 'FILE';
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((file) => file.id !== id));
    setSelectedTools((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
    if (expandedId === id) setExpandedId(null);
  };

  const allToolsSelected =
    uploadedFiles.length > 0 && uploadedFiles.every((f) => selectedTools[f.id]);

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      className={cn(
        'flex flex-col items-center justify-center min-h-screen transition-colors duration-200',
        isDragging ? 'bg-gray-100' : 'bg-white'
      )}
    >
      {/* Always render FileUploader so file input and drag-and-drop are always available */}
      <FileUploader
        ref={fileUploaderRef}
        onFilesSelected={handleFilesSelected}
      />
      {!cardEnabled && (
        <>
          <h1
            className="font-readex text-7xl font-bold mb-8 mt-10 text-primary"
            style={{ zIndex: 100 }}
          >
            Drop your file to transform it
          </h1>
          <div className="flex justify-center mt-4">
            <AddFileButton
              onClick={() => fileUploaderRef.current?.openFileDialog()}
            />
          </div>
        </>
      )}

      {cardEnabled && (
        <div
          className={cn(
            'w-full flex flex-col items-center gap-4 px-4 mt-24 py-8 transition-colors duration-200',
            isDragging ? 'bg-gray-100' : 'bg-white'
          )}
        >
          {!isApplying ? (
            <Carousel>
              {uploadedFiles.map((file, idx) => {
                const isExpanded = expandedId === file.id;
                return (
                  <motion.div
                    key={file.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      type: 'spring',
                      stiffness: 180,
                      damping: 22,
                    }}
                    className="flex-shrink-0 px-2"
                  >
                    <FileCard
                      className={cn(
                        'transition-all duration-200 rounded-2xl shadow-lg flex flex-col justify-between bg-white mx-auto',
                        isExpanded ? 'w-[25rem]' : 'w-[20rem] min-h-96'
                      )}
                    >
                      <CardHeader className="relative px-4 pt-4 pb-2 flex flex-col items-center">
                        <button
                          onClick={() => removeFile(file.id)}
                          className="absolute scale-125 right-4 top-0 z-10 bg-muted text-muted-foreground rounded-full shadow-md hover:bg-primary hover:shadow-lg transition-all p-1.5 group"
                          aria-label="Remove file"
                        >
                          <X className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : file.id)
                          }
                          className={cn(
                            'absolute left-3 top-0 h-7 px-3 py-1 text-base font-semibold text-gray-700 bg-neutral-50 rounded-full flex items-center border border-neutral-200 transition-all duration-300 ease-in-out',
                            isExpanded
                              ? 'w-auto max-w-full whitespace-normal'
                              : 'w-[5rem] overflow-hidden whitespace-nowrap truncate'
                          )}
                          style={{
                            minWidth: isExpanded ? undefined : '5rem',
                            zIndex: 2,
                          }}
                        >
                          <span className={isExpanded ? '' : 'truncate flex-1'}>
                            {file.name}
                          </span>
                        </button>
                        <div className="flex flex-col items-center justify-center w-full flex-1 mt-12 space-y-2">
                          {getFileIcon(file.iconType)}
                          <span className="text-5xl font-bold text-gray-900 tracking-wide ml-1">
                            {getFileExtension(file)}
                          </span>
                        </div>
                      </CardHeader>
                      <ToolButtons
                        file={file}
                        selectedTool={selectedTools[file.id] || null}
                        onSelectTool={(tool) =>
                          setSelectedTools((prev) => ({
                            ...prev,
                            [file.id]: tool,
                          }))
                        }
                      />
                      <CardContent />
                    </FileCard>
                  </motion.div>
                );
              })}
            </Carousel>
          ) : (
            <div
              className={cn(
                uploadedFiles.length === 1
                  ? 'fixed top-40 mt-20 left-10 z-50 grid grid-cols-1'
                  : 'fixed top-40 mt-20 left-10 z-50 grid grid-cols-2 gap-x-4 gap-y-4',
                uploadedFiles.length > 4 &&
                  'preview-scroll-grid max-h-[440px] overflow-y-scroll'
              )}
            >
              {uploadedFiles.map((file, idx) => {
                const isSingle = uploadedFiles.length === 1;
                const isPreview = previewingCard === file.id;
                return (
                  <motion.div
                    key={file.id}
                    initial={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                    animate={{
                      scale: 0.9,
                      x: 0,
                      y: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.6,
                      type: 'spring',
                      stiffness: 120,
                      damping: 18,
                    }}
                  >
                    {isPreview ? (
                      <div
                        className={
                          isSingle
                            ? 'w-[260px] h-[320px] bg-primary rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.07)] flex items-center justify-center cursor-pointer'
                            : 'w-[175px] h-[200px] bg-primary rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.07)] flex items-center justify-center cursor-pointer'
                        }
                        onClick={() => !isSingle && setPreviewingCard(null)}
                      >
                        <Eye
                          className={
                            isSingle
                              ? 'w-24 h-24 text-white'
                              : 'w-16 h-16 text-white'
                          }
                        />
                      </div>
                    ) : (
                      <div onClick={() => setPreviewingCard(file.id)}>
                        <PreviewCardButtons
                          extension={getFileExtension(file)}
                          order={idx + 1}
                          selectedTool={selectedTools[file.id] || null}
                        />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
          {/* Buttons row */}
          {!isApplying ? (
            <div className="flex items-center justify-center gap-4 ml-10 mt-2 mb-4">
              {uploadedFiles.length > 0 && (
                <AddFileButton
                  onClick={() => fileUploaderRef.current?.openFileDialog()}
                  className="scale-75"
                />
              )}
              <button
                onClick={() => setIsApplying(true)}
                disabled={!allToolsSelected}
                className={cn(
                  'bg-primary text-white rounded-full px-6 py-3 scale-90 text-lg font-bold shadow-md transition-all duration-200',
                  !allToolsSelected && 'opacity-50 cursor-not-allowed'
                )}
              >
                Apply
              </button>
            </div>
          ) : (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{
                opacity: 1,
                scale: 1.1,
                y: 0,
                left: previewingCard ? 875 : '50%',
                x: previewingCard ? 0 : '-50%',
                bottom: 40,
                position: 'fixed',
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className={cn(
                'z-50 bg-primary text-white rounded-full font-bold shadow-2xl',
                previewingCard
                  ? 'left-[875px] bottom-8 text-lg px-4 py-2'
                  : 'left-1/2 -translate-x-1/2 bottom-8 text-2xl px-6 py-3'
              )}
              style={{ position: 'fixed' }}
            >
              Convert
            </motion.button>
          )}
          {previewingCard &&
            selectedTools[previewingCard]?.startsWith('convert') && (
              <div className="absolute top-10 bottom-20 left-[500px] flex flex-row items-center gap-3 z-50">
                {/* Preview file name above preview */}
                <div className="flex flex-col items-center">
                  <span className="mb-2 rounded-full bg-gray-100 text-primary/70 shadow px-4 py-1 text-base font-semibold select-none max-w-[360px] truncate">
                    {(() => {
                      const file = uploadedFiles.find(
                        (f) => f.id === previewingCard
                      );
                      if (!file) return '';
                      return file.name;
                    })()}
                  </span>
                  <PreviewView
                    extension={(() => {
                      const file = uploadedFiles.find(
                        (f) => f.id === previewingCard
                      );
                      if (!file) return '';
                      return file.extension
                        ? `.${file.extension.toLowerCase()}`
                        : file.fileType.split('/')[1]?.toLowerCase() || 'FILE';
                    })()}
                  >
                    <>
                      <button
                        onClick={() => setIsPreviewModalOpen(true)}
                        className="absolute top-4 left-4 z-10 bg-white rounded-full shadow p-2 hover:bg-gray-100 transition-colors"
                        aria-label="Expand preview"
                        type="button"
                      >
                        <Maximize2 className="w-5 h-5 text-primary/60" />
                      </button>
                      {(() => {
                        const file = uploadedFiles.find(
                          (f) => f.id === previewingCard
                        );
                        if (!file) return 'Preview Unavailable';
                        if (file.iconType === 'image' && file.previewUrl) {
                          return (
                            <img
                              src={file.previewUrl}
                              alt={file.name}
                              className="object-contain w-full h-full rounded-2xl"
                            />
                          );
                        }
                        if (file.iconType === 'video' && file.previewUrl) {
                          return (
                            <video
                              src={file.previewUrl}
                              controls
                              className="object-contain w-full h-full rounded-2xl"
                            />
                          );
                        }
                        if (
                          file.extension?.toLowerCase() === 'pdf' &&
                          file.previewUrl
                        ) {
                          return (
                            <iframe
                              src={file.previewUrl}
                              title={file.name}
                              className="w-full h-full rounded-2xl bg-white"
                            />
                          );
                        }
                        return 'Preview Unavailable';
                      })()}
                    </>
                  </PreviewView>
                </div>
                <ArrowRight className="w-12 h-12 text-primary/60" />
                {/* Converted file name above converted */}
                <div className="flex flex-col items-center">
                  <span
                    className="mb-2 rounded-full bg-primary text-white shadow px-4 py-1 text-base font-semibold select-none max-w-[360px] truncate flex items-center gap-2 cursor-pointer"
                    onClick={() => setEditingConvertedName(true)}
                    title={(() => {
                      const file = uploadedFiles.find(
                        (f) => f.id === previewingCard
                      );
                      if (!file) return '';
                      const base = file.name.replace(/\.[^.]+$/, '');
                      return (convertedName || base) + '.pdf';
                    })()}
                  >
                    {editingConvertedName ? (
                      <>
                        <input
                          className="bg-transparent border-none outline-none text-white font-semibold max-w-[200px] truncate"
                          value={(() => {
                            const file = uploadedFiles.find(
                              (f) => f.id === previewingCard
                            );
                            if (!file) return '';
                            const base = file.name.replace(/\.[^.]+$/, '');
                            return convertedName || base;
                          })()}
                          autoFocus
                          onChange={(e) => setConvertedName(e.target.value)}
                          onBlur={() => setEditingConvertedName(false)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter')
                              setEditingConvertedName(false);
                          }}
                        />
                        <span className="ml-1 select-none">.pdf</span>
                        <Pencil className="w-4 h-4 ml-1 shrink-0" />
                      </>
                    ) : (
                      <>
                        <span className="truncate max-w-[200px] inline-block align-middle">
                          {(() => {
                            const file = uploadedFiles.find(
                              (f) => f.id === previewingCard
                            );
                            if (!file) return '';
                            const base = file.name.replace(/\.[^.]+$/, '');
                            return convertedName || base;
                          })()}
                        </span>
                        <span className="ml-1 select-none">.pdf</span>
                        <Pencil className="w-4 h-4 ml-1 shrink-0" />
                      </>
                    )}
                  </span>
                  <ConvertedView extension={'.pdf'}>
                    Converted Document
                  </ConvertedView>
                </div>
              </div>
            )}
          {isApplying && (
            <button
              onClick={() => setIsApplying(false)}
              className="fixed top-8 left-8 z-[100] bg-white rounded-full shadow-lg p-3 hover:bg-gray-100 transition-colors"
              aria-label="Back to carousel"
            >
              <ArrowLeft className="w-8 h-8 text-primary/60" />
            </button>
          )}
        </div>
      )}
      {isPreviewModalOpen &&
        (() => {
          const file = uploadedFiles.find((f) => f.id === previewingCard);
          if (!file) return null;
          return (
            <div className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center">
              <button
                onClick={() => setIsPreviewModalOpen(false)}
                className="absolute top-8 left-8 bg-white rounded-full shadow-lg p-3 hover:bg-gray-100 transition-colors z-[201]"
                aria-label="Minimize preview"
              >
                <Minimize2 className="w-8 h-8 text-primary/60" />
              </button>
              <div className="max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
                {file.iconType === 'image' && file.previewUrl && (
                  <img
                    src={file.previewUrl}
                    alt={file.name}
                    className="object-contain w-full h-full rounded-2xl"
                  />
                )}
                {file.iconType === 'video' && file.previewUrl && (
                  <video
                    src={file.previewUrl}
                    controls
                    className="object-contain w-full h-full rounded-2xl"
                  />
                )}
                {file.extension?.toLowerCase() === 'pdf' && file.previewUrl && (
                  <iframe
                    src={file.previewUrl}
                    title={file.name}
                    className="w-full h-full rounded-2xl bg-white"
                  />
                )}
              </div>
            </div>
          );
        })()}
    </div>
  );
}
