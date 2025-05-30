// Preview component: Shows a preview of uploaded files (image, PDF, etc). Extend to support more file types.
// Props: file (File object).

type PreviewProps = {
  file: File;
};

export default function Preview({ file }: PreviewProps) {
  // TODO: Implement actual preview logic for images/docs
  return (
    <div className="border rounded p-2 mt-2 text-sm text-gray-500">
      Preview for: {file.name}
    </div>
  );
} 