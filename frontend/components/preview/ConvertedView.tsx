import React from 'react';

interface ConvertedViewProps {
  extension: string;
  children?: React.ReactNode;
}

const ConvertedView: React.FC<ConvertedViewProps> = ({
  extension,
  children,
}) => (
  <div className="w-[400px] h-[500px] bg-white rounded-2xl shadow flex items-center justify-center text-primary text-2xl font-bold select-none relative">
    <span className="absolute top-4 right-4 rounded-lg px-3 py-1 bg-primary text-white shadow text-base font-semibold select-none">
      {extension}
    </span>
    {children}
  </div>
);

export default ConvertedView;
