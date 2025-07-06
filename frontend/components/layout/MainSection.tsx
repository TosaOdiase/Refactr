export default function MainSection() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-4 mt-4">
          <h2 className="text-5xl font-bold text-gray-900 mb-6 font-inter leading-tight">
            Refactr Your Files{" "}
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-transparent bg-clip-text drop-shadow-lg">
              Effortlessly.
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-inter leading-relaxed">
            Upload multiple files, preview them instantly, and convert images and documents
            {" "}
            <span className="bg-purple-200 px-2 py-1 rounded-lg font-medium text-gray-900 drop-shadow-sm">
              in just a few clicks.
            </span>{" "}
            - as simple as it gets!
          </p>
        </div>
    </main>
  );
}
