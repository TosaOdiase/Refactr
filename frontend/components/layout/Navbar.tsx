import { icons } from "../../utils/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDragDrop } from "../../hooks/useDragDrop";

export default function Navbar() {
  const { scrollToSection } = useDragDrop();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50 -mt-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center">
              <FontAwesomeIcon icon={icons.refactr} className="text-white text-lg" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900 font-inter">
              Refactr
            </h1>
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("features")}
            className="text-gray-600 hover:text-gray-900 font-inter text-md font-medium transition-colors duration-200 px-3"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="text-gray-600 hover:text-gray-900 font-inter text-md font-medium transition-colors duration-200 px-3"
          >
            Testimonials
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="text-gray-600 hover:text-gray-900 font-inter text-md font-medium transition-colors duration-200 px-3"
          >
            FAQ
          </button>
        </nav>

        <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2.5 rounded-xl font-inter text-sm font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg shadow-purple-200">
          Get Started
        </button>
      </div>
    </header>
  );
}
