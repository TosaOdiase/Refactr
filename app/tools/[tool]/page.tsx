import { notFound } from 'next/navigation';

// Dynamic tool page for Refactr. Renders the UI for each tool based on the URL param. Add tool-specific UI here.

const toolNames = {
  'image-converter': 'Image Converter',
  'document-converter': 'Document Converter',
  'image-cropper': 'Image Cropper',
  'video-editor': 'Video Editor',
};

export default function ToolPage({ params }: { params: { tool: string } }) {
  const tool = params.tool;
  const toolTitle = toolNames[tool as keyof typeof toolNames];
  if (!toolTitle) return notFound();
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-4">{toolTitle}</h1>
      <div className="text-gray-500">{toolTitle} UI coming soon...</div>
    </main>
  );
} 