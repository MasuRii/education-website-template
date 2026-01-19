import { Home, MoveLeft } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from '../components/UI';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2 lg:px-8">
      <div className="max-w-max mx-auto text-center">
        <main className="sm:flex sm:items-center">
          <p className="text-4xl font-extrabold text-brand-primary sm:text-5xl">
            404
          </p>
          <div className="sm:ml-6 sm:border-l sm:border-border-primary sm:pl-6">
            <div className="sm:border-l sm:border-transparent sm:pl-1">
              <h1 className="text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
                Page not found
              </h1>
              <p className="mt-4 text-lg text-text-tertiary">
                Please check the URL in the address bar and try again.
              </p>
            </div>
            <div className="mt-10 flex space-x-3 sm:border-l sm:border-transparent sm:pl-1">
              <Button
                onClick={() => navigate(-1)}
                variant="outline"
                className="flex items-center gap-2"
              >
                <MoveLeft size={18} />
                Go Back
              </Button>
              <Button
                onClick={() => navigate('/')}
                className="flex items-center gap-2"
              >
                <Home size={18} />
                Back to Home
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default NotFound;
