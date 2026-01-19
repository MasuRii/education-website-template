import { RefreshCw } from 'lucide-react';
import React from 'react';

import { Button } from '../Button';
import { Alert } from './Alert';

interface ErrorAlertProps {
  message?: string;
  title?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({
  message = 'An unexpected error occurred while fetching data.',
  title = 'Connection Error',
  onRetry,
  className,
}) => {
  return (
    <Alert 
      variant="error" 
      title={title} 
      className={className}
    >
      <div className="flex flex-col gap-3">
        <p>{message}</p>
        {onRetry && (
          <div className="flex justify-start">
            <Button
              variant="outline"
              size="sm"
              onClick={onRetry}
              leftIcon={<RefreshCw size={14} />}
              className="bg-white/50 hover:bg-white/80 border-error-dark/20 text-error-dark h-8 py-1"
            >
              Retry
            </Button>
          </div>
        )}
      </div>
    </Alert>
  );
};

export default ErrorAlert;
