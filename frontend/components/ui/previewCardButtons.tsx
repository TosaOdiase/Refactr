import React from 'react';
import { RefreshCcw, Pencil, ArrowDownLeft } from 'lucide-react';

export interface PreviewCardButtonsProps {
  className?: string;
  children?: React.ReactNode;
  extension?: string;
  order?: number;
  selectedTool?: string | null;
}

const toolIconMap: Record<string, React.ReactNode> = {
  convert: <RefreshCcw className="w-8 h-8 text-primary/40 font-bold" />,
  compress: <ArrowDownLeft className="w-8 h-8 text-primary/40 font-bold" />,
  edit: <Pencil className="w-8 h-8 text-primary/40 font-bold" />,
};

export const PreviewCardButtons: React.FC<PreviewCardButtonsProps> = ({
  className,
  children,
  extension,
  order,
  selectedTool,
}) => {
  // Determine which tool is selected (strip convert:target for convert)
  let toolKey: string | undefined = undefined;
  if (selectedTool) {
    if (selectedTool.startsWith('convert')) toolKey = 'convert';
    else if (selectedTool === 'compress') toolKey = 'compress';
    else if (selectedTool === 'edit') toolKey = 'edit';
  }

  return (
    <div
      className={[
        'w-[175px] h-[200px] bg-gray-50 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.07)] flex flex-col items-center justify-center relative group cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Tool indicator icon just above extension, 1px margin */}
      {toolKey && (
        <span
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center font-bold pointer-events-none"
          style={{ bottom: 'calc(50% - 4rem - 1px)' }}
        >
          {toolIconMap[toolKey]}
        </span>
      )}
      {/* File extension always centered */}
      {extension && (
        <span className="absolute left-1/2 -translate-x-1/2 top-20 -translate-y-1/2 flex items-center justify-center text-[2.5rem] font-bold text-primary/40 select-none pointer-events-none">
          {extension}
        </span>
      )}
      {/* Preview overlay on hover (hides extension/tool) */}
      <span className="absolute inset-0 flex items-center justify-center text-[2rem] font-bold text-primary/40 opacity-0 group-hover:opacity-100 group-hover:z-10 pointer-events-none transition-opacity duration-200 select-none bg-gray-50/90">
        Preview
      </span>
      {children}
    </div>
  );
};
