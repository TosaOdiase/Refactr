import * as React from 'react';
import { cn } from '../ui/shadowCn';
import { Button } from '../ui/button';
import { UploadedFile } from '../../types/fileTypes';

interface ToolButtonsProps {
  file: UploadedFile;
  selectedTool: string | null;
  onSelectTool: (tool: string) => void;
}

// Popular conversion targets by file type
const conversionOptions: Record<string, string[]> = {
  // Images
  jpg: ['pdf', 'png', 'webp', 'gif', 'svg', 'tiff'],
  jpeg: ['pdf', 'png', 'webp', 'gif', 'svg', 'tiff'],
  png: ['pdf', 'jpg', 'webp', 'gif', 'svg', 'tiff'],
  gif: ['pdf', 'jpg', 'png', 'webp', 'tiff'],
  webp: ['pdf', 'jpg', 'png', 'gif', 'tiff'],
  bmp: ['pdf', 'jpg', 'png', 'webp', 'tiff'],
  tiff: ['pdf', 'jpg', 'png', 'webp', 'gif'],
  heic: ['jpg', 'png', 'webp', 'pdf'],
  svg: ['pdf', 'png', 'jpg', 'webp'],
  // Videos
  mp4: ['mov', 'avi', 'webm', 'gif', 'mp3'],
  mov: ['mp4', 'avi', 'webm', 'gif', 'mp3'],
  avi: ['mp4', 'mov', 'webm', 'gif', 'mp3'],
  webm: ['mp4', 'mov', 'avi', 'gif', 'mp3'],
  mkv: ['mp4', 'mov', 'avi', 'webm', 'mp3'],
  flv: ['mp4', 'mov', 'avi', 'webm', 'mp3'],
  // Documents
  pdf: ['docx', 'txt', 'pptx', 'xlsx', 'jpg', 'png', 'html'],
  docx: ['pdf', 'txt', 'pptx', 'xlsx', 'jpg', 'png', 'html'],
  pptx: ['pdf', 'docx', 'txt', 'jpg', 'png', 'html'],
  xlsx: ['pdf', 'docx', 'txt', 'jpg', 'png', 'html'],
  txt: ['pdf', 'docx', 'pptx', 'xlsx', 'html'],
  rtf: ['pdf', 'docx', 'txt', 'html'],
  odt: ['pdf', 'docx', 'txt', 'html'],
};

// Helper to get conversion options for a file
function getConversionTargets(file: UploadedFile): string[] {
  const ext = file.extension?.toLowerCase();
  return conversionOptions[ext] || [];
}

// Helper to determine if file is image, video, or document
function isImage(file: UploadedFile) {
  return ['image'].includes(file.fileType.split('/')[0]);
}
function isVideo(file: UploadedFile) {
  return ['video'].includes(file.fileType.split('/')[0]);
}
function isDocument(file: UploadedFile) {
  return !isImage(file) && !isVideo(file);
}

const ToolButtons: React.FC<ToolButtonsProps> = ({
  file,
  selectedTool,
  onSelectTool,
}) => {
  const conversionTargets = getConversionTargets(file);
  const [selectedFormat, setSelectedFormat] = React.useState(
    conversionTargets[0] || ''
  );

  React.useEffect(() => {
    setSelectedFormat(conversionTargets[0] || '');
  }, [file.extension]);

  return (
    <div className="flex flex-col gap-3 mt-4 w-full items-center">
      {/* Convert Button (always shown) */}
      <Button
        onClick={() => onSelectTool('convert:' + selectedFormat)}
        className={cn(
          'w-[300px] px-12 py-5 text-white rounded-xl flex flex-col items-center',
          selectedTool?.startsWith('convert')
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-muted-foreground'
        )}
        disabled={!selectedFormat}
      >
        <span className="text-sm font-semibold flex items-center">
          Convert from{' '}
          {file.extension?.toUpperCase() ||
            file.fileType.split('/')[1]?.toUpperCase() ||
            'FILE'}{' '}
          to
          <select
            className="border rounded px-1.5 py-0.5 bg-white text-black ml-2 align-middle"
            value={selectedFormat}
            onChange={(e) => {
              setSelectedFormat(e.target.value);
              onSelectTool('convert:' + e.target.value);
            }}
          >
            {conversionTargets.map((target) => (
              <option key={target} value={target}>
                {target.toUpperCase()}
              </option>
            ))}
          </select>
        </span>
      </Button>

      {/* Decrease file size (all types) */}
      <Button
        onClick={() => onSelectTool('compress')}
        className={cn(
          'w-[300px] px-4 py-4 text-white rounded-xl flex items-center justify-center',
          selectedTool === 'compress'
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-muted-foreground'
        )}
      >
        <span className="text-sm font-semibold">Decrease file size</span>
      </Button>

      {/* Edit (only for images and videos) */}
      {(isImage(file) || isVideo(file)) && (
        <Button
          onClick={() => onSelectTool('edit')}
          className={cn(
            'w-[300px] px-4 py-4 text-white rounded-xl flex items-center justify-center',
            selectedTool === 'edit'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground'
          )}
        >
          <span className="text-sm font-semibold">
            Edit {isImage(file) ? 'image' : 'video'}
          </span>
        </Button>
      )}
    </div>
  );
};

export default ToolButtons;
