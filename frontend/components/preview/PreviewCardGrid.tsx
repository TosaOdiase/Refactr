import React from 'react';
import { motion } from 'framer-motion';
import { PreviewCardButtons } from '../ui/previewCardButtons';
import { UploadedFile } from '@/types/fileTypes';

interface PreviewCardGridProps {
  uploadedFiles: UploadedFile[];
  readyToConvertCards: Set<string>;
  setReadyToConvertCards: React.Dispatch<React.SetStateAction<Set<string>>>;
  selectedTools: Record<string, string | null>;
  previewingCard: string | null;
  setPreviewingCard: (id: string | null) => void;
  getFileExtension: (file: UploadedFile) => string;
}

const PreviewCardGrid: React.FC<PreviewCardGridProps> = ({
  uploadedFiles,
  readyToConvertCards,
  setReadyToConvertCards,
  selectedTools,
  previewingCard,
  setPreviewingCard,
  getFileExtension,
}) => {
  return (
    <div
      className={[
        'fixed left-0 z-50 grid grid-cols-2 gap-x-2 gap-y-2 items-center',
        'w-full max-w-full sm:w-[260px] md:w-[320px] lg:w-[340px] h-auto',
        uploadedFiles.length > 4 &&
          'preview-scroll-grid max-h-[60vh] overflow-y-scroll bg-white/90 rounded-r-2xl shadow-lg',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ minHeight: '300px', top: '12rem', left: '4rem' }}
    >
      {/* Select all button (toggle) */}
      <div className="col-span-2 flex items-center mb-2">
        <button
          className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors text-base font-semibold"
          onClick={() => {
            const allSelected = uploadedFiles.every((f) =>
              readyToConvertCards.has(f.id)
            );
            if (allSelected) {
              setReadyToConvertCards(new Set());
            } else {
              setReadyToConvertCards(new Set(uploadedFiles.map((f) => f.id)));
            }
          }}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
          {uploadedFiles.every((f) => readyToConvertCards.has(f.id))
            ? 'Deselect all'
            : 'Select all'}
        </button>
      </div>
      {uploadedFiles.map((file, idx) => {
        const isSingle = uploadedFiles.length === 1;
        const isPreview = previewingCard === file.id;
        const isReadyToConvert = readyToConvertCards.has(file.id);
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
            <div
              onClick={() => {
                if (!isPreview && !isReadyToConvert) setPreviewingCard(file.id);
              }}
            >
              <PreviewCardButtons
                extension={getFileExtension(file)}
                order={idx + 1}
                selectedTool={selectedTools[file.id] || null}
                isPreviewing={isPreview}
                isOnlyCard={isSingle}
                readyToConvert={isReadyToConvert}
                onReadyToConvert={() =>
                  setReadyToConvertCards((prev) => new Set([...prev, file.id]))
                }
                onCancelReadyToConvert={() =>
                  setReadyToConvertCards((prev) => {
                    const next = new Set(prev);
                    next.delete(file.id);
                    return next;
                  })
                }
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default PreviewCardGrid;
