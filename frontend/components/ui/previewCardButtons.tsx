import React from 'react';
import {
  Eye,
  X,
  ArrowRight,
  RefreshCcw,
  Pencil,
  ArrowDownLeft,
} from 'lucide-react';

export interface PreviewCardButtonsProps {
  className?: string;
  children?: React.ReactNode;
  extension?: string;
  order?: number;
  selectedTool?: string | null;
  isPreviewing?: boolean;
  isOnlyCard?: boolean;
  readyToConvert?: boolean;
  onReadyToConvert?: () => void;
  onCancelReadyToConvert?: () => void;
  showHoverCheckmark?: boolean;
}

const toolIconMap: Record<string, React.ReactNode> = {
  convert: <RefreshCcw className="w-10 h-10" />,
  compress: <ArrowDownLeft className="w-10 h-10" />,
  edit: <Pencil className="w-10 h-10" />,
};

export const PreviewCardButtons: React.FC<PreviewCardButtonsProps> = ({
  className,
  children,
  extension,
  order,
  selectedTool,
  isPreviewing,
  isOnlyCard,
  readyToConvert,
  onReadyToConvert,
  onCancelReadyToConvert,
  showHoverCheckmark,
}) => {
  let toolKey: string | undefined = undefined;
  if (selectedTool) {
    if (selectedTool.startsWith('convert')) toolKey = 'convert';
    else if (selectedTool === 'compress') toolKey = 'compress';
    else if (selectedTool === 'edit') toolKey = 'edit';
  }

  if (readyToConvert) {
    return (
      <div className="relative w-[175px] h-[200px] bg-primary rounded-2xl shadow flex items-center justify-center">
        <button
          className="absolute top-2 right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow"
          onClick={(e) => {
            e.stopPropagation();
            onCancelReadyToConvert?.();
          }}
        >
          <X className="w-6 h-6 text-white" />
        </button>
        <span className="text-green-500 text-5xl flex items-center justify-center">
          {toolKey && toolIconMap[toolKey]}
        </span>
      </div>
    );
  }

  return (
    <div
      className={[
        'relative w-[175px] h-[200px] rounded-2xl shadow flex flex-col items-center justify-center group cursor-pointer transition-colors duration-200',
        isPreviewing ? 'bg-primary' : 'bg-gray-50',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showHoverCheckmark && (
        <button
          className="absolute top-2 right-2 w-10 h-10 bg-muted rounded-full flex items-center justify-center shadow z-20 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            onReadyToConvert?.();
          }}
          aria-label="Ready to convert"
          tabIndex={-1}
        >
          <svg
            className="w-6 h-6 text-muted-foreground"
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
        </button>
      )}
      {isPreviewing && !readyToConvert && (
        <>
          <button
            className="absolute top-2 right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow z-20"
            onClick={(e) => {
              e.stopPropagation();
              onReadyToConvert?.();
            }}
            aria-label="Ready to convert"
          >
            <svg
              className="w-6 h-6 text-white"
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
          </button>
          <Eye className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white" />
        </>
      )}
      {!isPreviewing && extension && (
        <span className="absolute left-1/2 -translate-x-1/2 top-20 -translate-y-1/2 flex items-center justify-center text-[2.5rem] font-bold text-primary/40 select-none pointer-events-none">
          {extension}
        </span>
      )}
      {!isPreviewing && toolKey && (
        <span
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center font-bold pointer-events-none"
          style={{ bottom: 'calc(50% - 4rem - 1px)' }}
        >
          {toolIconMap[toolKey]}
        </span>
      )}
      {!isPreviewing && (
        <span className="absolute inset-0 flex items-center justify-center text-[2rem] font-bold text-primary/40 opacity-0 group-hover:opacity-100 group-hover:z-10 pointer-events-none transition-opacity duration-200 select-none bg-gray-50/90">
          Preview
        </span>
      )}
      {children}
    </div>
  );
};
