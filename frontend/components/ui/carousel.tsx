import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Carousel({ children }: { children: React.ReactNode }) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const count = React.Children.count(children);

  const scrollPrev = () => setSelectedIndex((idx) => Math.max(idx - 1, 0));
  const scrollNext = () =>
    setSelectedIndex((idx) => Math.min(idx + 1, count - 1));
  const goTo = (idx: number) => setSelectedIndex(idx);

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex items-center min-h-[300px]">
        {/* Left Arrow */}
        {count > 1 && (
          <button
            className="bg-white rounded-full shadow p-2 disabled:opacity-30"
            onClick={scrollPrev}
            disabled={selectedIndex === 0}
            aria-label="Previous"
            type="button"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
        )}
        {/* Card */}
        <div className="flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -40 }}
              transition={{ duration: 0.32, ease: 'easeInOut' }}
              className="flex justify-center"
            >
              {React.Children.toArray(children)[selectedIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Right Arrow */}
        {count > 1 && (
          <button
            className="bg-white rounded-full shadow p-2 disabled:opacity-30"
            onClick={scrollNext}
            disabled={selectedIndex === count - 1}
            aria-label="Next"
            type="button"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        )}
      </div>
      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: count }).map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 rounded-full ${
              selectedIndex === idx ? 'bg-primary' : 'bg-gray-300'
            }`}
            onClick={() => goTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
