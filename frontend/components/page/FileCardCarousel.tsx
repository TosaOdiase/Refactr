import React from 'react';
import { motion } from 'framer-motion';
import { UploadedFile } from '@/types/fileTypes';
import { FileCard, CardHeader, CardContent } from '../ui/fileCard';
import ToolButtons from '../buttons/toolButtons';
import { X } from 'lucide-react';
import { cn } from '@/components/ui/shadowCn';

interface FileCardCarouselProps {
  uploadedFiles: UploadedFile[];
  expandedId: string | null;
  setExpandedId: (id: string | null) => void;
  selectedTools: Record<string, string | null>;
  setSelectedTools: React.Dispatch<
    React.SetStateAction<Record<string, string | null>>
  >;
  getFileIcon: (type: string) => React.ReactNode;
  getFileExtension: (file: UploadedFile) => string;
  removeFile: (id: string) => void;
}

const FileCardCarousel: React.FC<FileCardCarouselProps> = ({
  uploadedFiles,
  expandedId,
  setExpandedId,
  selectedTools,
  setSelectedTools,
  getFileIcon,
  getFileExtension,
  removeFile,
}) => {
  return (
    <>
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
                  onClick={() => setExpandedId(isExpanded ? null : file.id)}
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
    </>
  );
};

export default FileCardCarousel;
