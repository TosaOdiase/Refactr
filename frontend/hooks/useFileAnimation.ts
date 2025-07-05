import React from "react";

export function useFileAnimation(files: any[], currentFileIndex: number, setCurrentFileIndex: (i: number) => void) {
  const [direction, setDirection] = React.useState(0);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentFileIndex(Math.max(0, currentFileIndex - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentFileIndex(Math.min(files.length - 1, currentFileIndex + 1));
  };

  return {
    direction,
    setDirection,
    handlePrev,
    handleNext,
  };
}