import { motion } from "framer-motion";
import FileCard from "./FileCard";
import { UploadedFile } from "types/fileTypes";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface AnimatedFileCardProps {
  file: UploadedFile;
  direction: number;
  fileIcon: IconDefinition;
  outputFormat: string;
  availableFormats: string[];
  onRemove: () => void;
  onFormatChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export default function AnimatedFileCard({
  file,
  direction,
  fileIcon,
  outputFormat,
  availableFormats,
  onRemove,
  onFormatChange,
}: AnimatedFileCardProps) {
  return (
    <motion.div
      key={file.id}
      initial={{ x: direction > 0 ? 100 : -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: direction > 0 ? -100 : 100, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="w-[420px]"
    >
      <FileCard
        file={file}
        fileIcon={fileIcon}
        outputFormat={outputFormat}
        availableFormats={availableFormats}
        onRemove={onRemove}
        onFormatChange={onFormatChange}
      />
    </motion.div>
  );
}
