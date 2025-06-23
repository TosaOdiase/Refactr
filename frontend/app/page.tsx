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
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { cn } from '@/components/ui/shadowCn';
import { buttonVariants } from '@/components/ui/button';
import { AddFileButton } from '../components/buttons/addFileButton';
import { PreviewCardButtons } from '../components/ui/previewCardButtons';
import PreviewView from '../components/preview/PreviewView';
import ConvertedView from '../components/preview/ConvertedView';
import PreviewCardGrid from '../components/preview/PreviewCardGrid';
import FileCardCarousel from '../components/page/FileCardCarousel';
import { cleanupFileUrl, getCachedFileUrl } from '../utils/fileCache';

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedTools, setSelectedTools] = useState<
    Record<string, string | null>
  >({});
  const [isDragging, setIsDragging] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  const [isApplying, setIsApplying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [previewingCard, setPreviewingCard] = useState<string | null>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [editingConvertedName, setEditingConvertedName] = useState(false);
  const [convertedName, setConvertedName] = useState('');
  const [readyToConvertCards, setReadyToConvertCards] = useState<Set<string>>(
    new Set()
  );
  const [previewsLoaded, setPreviewsLoaded] = useState<Record<string, boolean>>(
    {}
  );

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

  // Preload preview URLs for all uploaded files
  useEffect(() => {
    uploadedFiles.forEach((file) => {
      if (!file.previewUrl || previewsLoaded[file.id]) return;
      const img = new window.Image();
      img.onload = () =>
        setPreviewsLoaded((prev) => ({ ...prev, [file.id]: true }));
      img.onerror = () =>
        setPreviewsLoaded((prev) => ({ ...prev, [file.id]: true }));
      img.src = file.previewUrl;
    });
  }, [uploadedFiles, previewsLoaded]);

  const handleFilesSelected = async (files: FileList) => {
    const uploaded = await createUploadedFiles(files);
    setUploadedFiles((prev) => {
      const existingIds = new Set(prev.map((f) => f.id));
      return [...prev, ...uploaded.filter((f) => !existingIds.has(f.id))];
    });
  };

  const handleApplyClick = async () => {
    setIsLoading(true);
    setLoadingProgress(0);

    // Wait for all preview images to load
    const imageFiles = uploadedFiles.filter(
      (file) => file.iconType === 'image' && file.previewUrl
    );

    if (imageFiles.length > 0) {
      let completedCount = 0;
      const totalImages = imageFiles.length;

      const loadPromises = imageFiles.map((file) => {
        return new Promise<void>((resolve) => {
          if (previewsLoaded[file.id]) {
            completedCount++;
            setLoadingProgress((completedCount / totalImages) * 100);
            resolve();
            return;
          }

          const img = new window.Image();
          img.onload = () => {
            setPreviewsLoaded((prev) => ({ ...prev, [file.id]: true }));
            completedCount++;
            setLoadingProgress((completedCount / totalImages) * 100);
            resolve();
          };
          img.onerror = () => {
            setPreviewsLoaded((prev) => ({ ...prev, [file.id]: true }));
            completedCount++;
            setLoadingProgress((completedCount / totalImages) * 100);
            resolve();
          };
          img.src = file.previewUrl!;
        });
      });

      await Promise.all(loadPromises);
    }

    // Add a minimum delay to show the loading state
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsLoading(false);
    setLoadingProgress(0);
    setIsApplying(true);
  };

  const onDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setDragCounter(0);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = await createUploadedFiles(e.dataTransfer.files);
      if (files.length > 0) handleFilesSelected(e.dataTransfer.files);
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
    const fileToRemove = uploadedFiles.find((f) => f.id === id);
    if (fileToRemove) {
      cleanupFileUrl(fileToRemove.originalFile);
    }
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

  // Extract extension from selectedTool (e.g., 'convert:pdf' => 'pdf')
  function getConvertedExtension(selectedTool: string | null | undefined) {
    if (selectedTool && selectedTool.startsWith('convert:')) {
      return selectedTool.split(':')[1] || 'pdf';
    }
    return 'pdf';
  }

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      className={cn(
        'flex flex-col items-center justify-center min-h-screen w-full transition-colors duration-200',
        isDragging ? 'bg-gray-100' : 'bg-white'
      )}
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[300] bg-gray-100/80 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-6 w-full max-w-md px-8">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary h-3 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${loadingProgress}%` }}
              ></div>
            </div>
            <p className="text-lg font-semibold text-gray-700">
              Preparing previews... {Math.round(loadingProgress)}%
            </p>
          </div>
        </div>
      )}

      {/* Always render FileUploader so file input and drag-and-drop are always available */}
      <FileUploader
        ref={fileUploaderRef}
        onFilesSelected={handleFilesSelected}
      />
      {!cardEnabled && (
        <>
          <h1
            className="font-readex text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 mt-10 text-primary text-center px-2"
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
            'w-full flex flex-col items-center gap-4 px-2 sm:px-4 md:px-8 mt-10 md:mt-24 py-4 md:py-8 transition-colors duration-200',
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
                    className="flex-shrink-0 px-1 sm:px-2"
                  >
                    <FileCard
                      className={cn(
                        'transition-all duration-200 rounded-2xl shadow-lg flex flex-col justify-between bg-white mx-auto',
                        isExpanded
                          ? 'w-full max-w-lg min-w-0'
                          : 'w-full max-w-xs min-w-0 min-h-80 sm:min-h-96',
                        'sm:w-[20rem] md:w-[22rem] lg:w-[25rem]'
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
            <PreviewCardGrid
              uploadedFiles={uploadedFiles}
              readyToConvertCards={readyToConvertCards}
              setReadyToConvertCards={setReadyToConvertCards}
              selectedTools={selectedTools}
              previewingCard={previewingCard}
              setPreviewingCard={setPreviewingCard}
              getFileExtension={getFileExtension}
            />
          )}
          {/* Buttons row */}
          {!isApplying ? (
            <div className="flex items-center justify-center gap-4 ml-0 sm:ml-10 mt-2 mb-4 flex-wrap w-full">
              {uploadedFiles.length > 0 && (
                <AddFileButton
                  onClick={() => fileUploaderRef.current?.openFileDialog()}
                  className="scale-75"
                />
              )}
              <button
                onClick={handleApplyClick}
                disabled={!allToolsSelected}
                className={cn(
                  'bg-primary text-white rounded-full px-4 sm:px-6 py-2 sm:py-3 scale-90 text-base sm:text-lg font-bold shadow-md transition-all duration-200',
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
                left: '50%',
                x: '-50%',
                bottom: 40,
                position: 'fixed',
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className={cn(
                'z-50 bg-primary text-white rounded-full font-bold shadow-2xl',
                'w-full max-w-xs md:max-w-sm px-4 sm:px-6 py-2 sm:py-3 text-base sm:text-lg'
              )}
              style={{ position: 'fixed' }}
            >
              Convert
            </motion.button>
          )}
          {previewingCard &&
            selectedTools[previewingCard]?.startsWith('convert') && (
              <div className="w-full flex justify-end">
                <div className="flex flex-col md:flex-row items-center gap-0 md:gap-0 max-w-4xl w-full -mt-8 mb-3 ">
                  {/* Preview Panel */}
                  <div className="w-full min-w-[180px] min-h-[240px] max-w-sm aspect-[3/4] h-auto flex flex-col items-center justify-center">
                    <span className="mb-2 rounded-full bg-gray-100 text-primary/70 shadow px-4 py-1 text-base font-semibold select-none max-w-[360px] truncate">
                      {(() => {
                        const file = uploadedFiles.find(
                          (f) => f.id === previewingCard
                        );
                        if (!file) return '';
                        return file.name;
                      })()}
                    </span>
                    {(() => {
                      const file = uploadedFiles.find(
                        (f) => f.id === previewingCard
                      );
                      return (
                        <PreviewView
                          extension={
                            file
                              ? file.extension
                                ? `.${file.extension.toLowerCase()}`
                                : file.fileType.split('/')[1]?.toLowerCase() ||
                                  'FILE'
                              : ''
                          }
                        >
                          {/* Expand button in top-left */}
                          <button
                            onClick={() => setIsPreviewModalOpen(true)}
                            className="absolute top-4 left-4 z-10 bg-white rounded-full shadow p-2 hover:bg-gray-100 transition-colors"
                            aria-label="Expand preview"
                            type="button"
                          >
                            <Maximize2 className="w-5 h-5 text-primary/60" />
                          </button>
                          {file ? (
                            file.iconType === 'image' ? (
                              <img
                                src={getCachedFileUrl(file.originalFile)}
                                alt={file.name}
                                className="object-contain w-[85%] h-[85%] max-h-[70vh] md:max-h-[75vh] mx-auto"
                              />
                            ) : file.iconType === 'video' ? (
                              <video
                                src={getCachedFileUrl(file.originalFile)}
                                controls
                                className="object-contain w-[85%] h-[85%] max-h-[70vh] md:max-h-[75vh] mx-auto"
                              />
                            ) : file.extension?.toLowerCase() === 'pdf' ? (
                              <iframe
                                src={`${getCachedFileUrl(
                                  file.originalFile
                                )}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                                title={file.name}
                                className="w-[85%] h-[85%] bg-white max-h-[70vh] md:max-h-[75vh] mx-auto"
                                style={{ border: 'none' }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl text-gray-400 text-lg font-semibold">
                                Preview Unavailable
                              </div>
                            )
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl text-gray-400 text-lg font-semibold">
                              Preview Unavailable
                            </div>
                          )}
                        </PreviewView>
                      );
                    })()}
                  </div>
                  {/* Arrow icon between panels */}
                  <div className="hidden md:flex flex-col items-center justify-center h-full">
                    <ArrowRight className="w-12 h-12 text-primary/60" />
                  </div>
                  {/* Converted Panel */}
                  <div className="w-full min-w-[180px] min-h-[240px] max-w-sm aspect-[3/4] h-auto flex flex-col items-center justify-center">
                    {(() => {
                      const file = uploadedFiles.find(
                        (f) => f.id === previewingCard
                      );
                      if (!file) return null;
                      const selectedTool = selectedTools[previewingCard];
                      const convertedExtension =
                        getConvertedExtension(selectedTool);
                      const base = file.name.replace(/\.[^.]+$/, '');
                      return (
                        <>
                          <span
                            className="mb-2 rounded-full bg-primary text-white shadow px-4 py-1 text-base font-semibold select-none max-w-[360px] truncate flex items-center gap-2 cursor-pointer"
                            onClick={() => setEditingConvertedName(true)}
                            title={
                              (convertedName || base) + '.' + convertedExtension
                            }
                          >
                            {editingConvertedName ? (
                              <>
                                <input
                                  className="bg-transparent border-none outline-none text-white font-semibold max-w-[200px] truncate"
                                  value={convertedName || base}
                                  autoFocus
                                  onChange={(e) =>
                                    setConvertedName(e.target.value)
                                  }
                                  onBlur={() => setEditingConvertedName(false)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter')
                                      setEditingConvertedName(false);
                                  }}
                                />
                                <span className="ml-1 select-none">
                                  .{convertedExtension}
                                </span>
                                <Pencil className="w-4 h-4 ml-1 shrink-0" />
                              </>
                            ) : (
                              <>
                                <span className="truncate max-w-[200px] inline-block align-middle">
                                  {convertedName || base}
                                </span>
                                <span className="ml-1 select-none">
                                  .{convertedExtension}
                                </span>
                                <Pencil className="w-4 h-4 ml-1 shrink-0" />
                              </>
                            )}
                          </span>
                          <ConvertedView extension={`.${convertedExtension}`}>
                            Converted Document
                          </ConvertedView>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}
          {isApplying && (
            <button
              onClick={() => setIsApplying(false)}
              className="fixed top-4 left-4 z-[100] bg-white rounded-full shadow-lg p-2 sm:p-3 hover:bg-gray-100 transition-colors"
              aria-label="Back to carousel"
            >
              <ArrowLeft className="w-6 h-6 sm:w-8 sm:h-8 text-primary/60" />
            </button>
          )}
        </div>
      )}
      {isPreviewModalOpen &&
        (() => {
          const file = uploadedFiles.find((f) => f.id === previewingCard);
          if (!file || !getCachedFileUrl(file.originalFile)) {
            return (
              <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl text-gray-400 text-lg font-semibold">
                Preview Unavailable
              </div>
            );
          }
          return (
            <div className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center px-2 sm:px-0">
              <button
                onClick={() => setIsPreviewModalOpen(false)}
                className="absolute top-4 left-4 bg-white rounded-full shadow-lg p-2 sm:p-3 hover:bg-gray-100 transition-colors z-[201]"
                aria-label="Minimize preview"
              >
                <Minimize2 className="w-6 h-6 sm:w-8 sm:h-8 text-primary/60" />
              </button>
              <div className="max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
                {file.iconType === 'image' &&
                  getCachedFileUrl(file.originalFile) && (
                    <img
                      src={getCachedFileUrl(file.originalFile)}
                      alt={file.name}
                      className="object-contain w-full h-full max-h-full mx-auto"
                    />
                  )}
                {file.iconType === 'video' &&
                  getCachedFileUrl(file.originalFile) && (
                    <video
                      src={getCachedFileUrl(file.originalFile)}
                      controls
                      className="object-contain w-full h-full max-h-full mx-auto"
                    />
                  )}
                {file.extension?.toLowerCase() === 'pdf' &&
                  getCachedFileUrl(file.originalFile) && (
                    <iframe
                      src={`${getCachedFileUrl(
                        file.originalFile
                      )}#toolbar=0&navpanes=0&scrollbar=0&view=FitV`}
                      title={file.name}
                      className="w-full h-full bg-white max-h-full mx-auto"
                      style={{ border: 'none' }}
                    />
                  )}
              </div>
            </div>
          );
        })()}
    </div>
  );
}
