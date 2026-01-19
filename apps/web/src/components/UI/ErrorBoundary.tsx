import { motion } from 'framer-motion';
import { AlertTriangle, Home,RefreshCw } from 'lucide-react';
import React, { Component, ErrorInfo, ReactNode } from 'react';

import { Button } from './Button';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-[400px] w-full items-center justify-center p-6 bg-surface-primary rounded-xl border border-border-primary">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md text-center"
          >
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-error-light text-error"
                >
                  <AlertTriangle size={40} />
                </motion.div>
                <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-white shadow-sm flex items-center justify-center text-error text-xs font-bold border border-error-light">
                  !
                </div>
              </div>
            </div>

            <h2 className="text-xl font-bold text-neutral-900 mb-2">
              Oops! Something went wrong
            </h2>
            <p className="text-sm text-neutral-600 mb-8">
              We encountered an unexpected error while rendering this part of the application. 
              Please try resetting the state or refreshing the page.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={this.handleReset}
                variant="primary"
                size="sm"
                leftIcon={<RefreshCw size={14} />}
              >
                Try Again
              </Button>
              <Button
                onClick={this.handleReload}
                variant="outline"
                size="sm"
              >
                Refresh Page
              </Button>
            </div>
            
            <a 
              href="/"
              className="mt-6 inline-flex items-center text-xs font-medium text-brand-primary hover:underline"
            >
              <Home size={12} className="mr-1" />
              Return to Homepage
            </a>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
