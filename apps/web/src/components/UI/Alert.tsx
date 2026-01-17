import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import React from 'react';

import { cn } from '../../utils/cn';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

const variantStyles: Record<AlertVariant, string> = {
  info: 'bg-blue-50 text-blue-800 border-blue-200',
  success: 'bg-green-50 text-green-800 border-green-200',
  warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  error: 'bg-red-50 text-red-800 border-red-200',
};

const iconStyles: Record<AlertVariant, React.ReactNode> = {
  info: <Info className="h-5 w-5 text-blue-400" />,
  success: <CheckCircle2 className="h-5 w-5 text-green-400" />,
  warning: <AlertCircle className="h-5 w-5 text-yellow-400" />,
  error: <XCircle className="h-5 w-5 text-red-400" />,
};

const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  onClose,
  className,
}) => {
  return (
    <div
      className={cn(
        'relative w-full rounded-lg border p-4 flex gap-3',
        variantStyles[variant],
        className
      )}
      role="alert"
    >
      <div className="flex-shrink-0">{iconStyles[variant]}</div>
      <div className="flex-1">
        {title && <h5 className="mb-1 font-semibold leading-none tracking-tight">{title}</h5>}
        <div className="text-sm opacity-90">{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 inline-flex items-center justify-center h-5 w-5 rounded-md hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-current transition-colors"
          aria-label="Close alert"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default Alert;
