import Link from 'next/link';

// Home page for Refactr. Lists links to all available tools. Edit to update the landing page or add/remove tools.

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8">Toolboxify</h1>
      <ul className="space-y-4">
        <li><Link href="/tools/image-converter" className="text-blue-600 hover:underline">Image Converter</Link></li>
        <li><Link href="/tools/document-converter" className="text-blue-600 hover:underline">Document Converter</Link></li>
        <li><Link href="/tools/image-cropper" className="text-blue-600 hover:underline">Image Cropper</Link></li>
        <li><Link href="/tools/video-editor" className="text-blue-600 hover:underline">Video Editor</Link></li>
      </ul>
    </main>
  );
} 