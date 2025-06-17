// components/buttons/convert-button.tsx

import * as React from 'react';
import { cn } from '@/components/ui/shadowCn';
import { buttonVariants } from '@/components/ui/button';

interface ConvertButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const ConvertButton = React.forwardRef<HTMLButtonElement, ConvertButtonProps>(
  ({ className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          buttonVariants({ variant: 'default', size: 'default' }),
          'rounded-full py-3 text-white',
          className
        )}
        {...props}
      >
        Apply
      </button>
    );
  }
);

ConvertButton.displayName = 'ConvertButton';

export { ConvertButton };
