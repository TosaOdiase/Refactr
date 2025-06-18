import React from 'react';

interface PreviewViewProps {
  extension: string;
  children?: React.ReactNode;
}

const PreviewView: React.FC<PreviewViewProps> = ({ extension, children }) => {
  // Check if the child is an image
  const isImage = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && child.type === 'img'
  );
  return (
    <div
      className={[
        'w-[400px] h-[500px] rounded-2xl shadow flex items-center justify-center text-gray-400 text-lg font-semibold select-none relative overflow-hidden',
        isImage ? 'bg-white' : 'bg-gray-100',
      ].join(' ')}
    >
      <span className="absolute top-4 right-4 rounded-lg px-3 py-1 bg-gray-100 text-primary/50 shadow text-base font-semibold select-none">
        {extension}
      </span>
      <div className="w-full h-full flex items-center justify-center">
        {React.Children.map(children, (child) =>
          React.isValidElement(child) && child.type === 'img'
            ? React.cloneElement(child as React.ReactElement<any>, {
                className:
                  'object-contain max-w-full max-h-full w-full h-full rounded-2xl',
              })
            : child
        )}
      </div>
    </div>
  );
};

export default PreviewView;
