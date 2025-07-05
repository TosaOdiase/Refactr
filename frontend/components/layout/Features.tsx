import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";

export default function Features() {
    return (
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="text-center p-8 rounded-2xl hover:bg-gray-50 transition-all duration-200">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-2xl flex items-center justify-center mx-auto mb-6 drop-shadow-lg">
              <FontAwesomeIcon icon={icons.shield} className="text-yellow-800 text-xl drop-shadow-sm" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-inter drop-shadow-sm">
              Secure & Private
            </h3>
            <p className="text-gray-600 font-inter leading-relaxed">
              All processing happens locally in your browser
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl hover:bg-gray-50 transition-all duration-200">
            <div className="w-16 h-16 bg-gradient-to-br from-green-200 to-emerald-300 rounded-2xl flex items-center justify-center mx-auto mb-6 drop-shadow-lg">
              <FontAwesomeIcon icon={icons.lightning} className="text-green-800 text-xl drop-shadow-sm" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-inter drop-shadow-sm">
              Fast Processing
            </h3>
            <p className="text-gray-600 font-inter leading-relaxed">
              No uploads needed, instant conversion
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl hover:bg-gray-50 transition-all duration-200">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-200 to-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-6 drop-shadow-lg">
              <FontAwesomeIcon icon={icons.wand} className="text-purple-800 text-xl drop-shadow-sm" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-inter drop-shadow-sm">
              Multiple Formats
            </h3>
            <p className="text-gray-600 font-inter leading-relaxed">
              Support for all common file types
            </p>
          </div>
        </div>
    );
}