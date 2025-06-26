import * as React from 'react';
import { cn } from '@/components/ui/shadowCn';

interface AddFileButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClick?: () => void;
}

const AddFileButton = React.forwardRef<HTMLButtonElement, AddFileButtonProps>(
  ({ className, onClick, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        onClick={onClick}
        className={cn(
          'relative w-12 h-12 bg-primary text-white flex items-center justify-center rounded-full z-50',
          'leading-none font-normal',
          className
        )}
        {...props}
      >
        {/* Plus sign */}
        <span className="absolute inset-0 flex items-center justify-center z-50">
          <span className="w-7 h-7 relative flex items-center justify-center">
            {/* Horizontal */}
            <span
              className="absolute left-0 right-0 top-1/2 h-[5px] bg-white rounded"
              style={{ transform: 'translateY(-50%)' }}
            />
            {/* Vertical */}
            <span
              className="absolute top-0 bottom-0 left-1/2 w-[5px] bg-white rounded"
              style={{ transform: 'translateX(-50%)' }}
            />
          </span>
        </span>
      </button>
    );
  }
);

AddFileButton.displayName = 'AddFileButton';
export { AddFileButton };
