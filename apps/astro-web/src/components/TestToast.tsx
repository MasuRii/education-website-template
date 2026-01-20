import React from 'react';

import { addToast } from '../stores/toastStore';
import { Button } from './ui/Button';

export const TestToastTrigger: React.FC = () => {
  const showToasts = () => {
    addToast({
      message: 'This is a success message!',
      type: 'success',
    });
    
    setTimeout(() => {
      addToast({
        message: 'Something went wrong.',
        type: 'error',
      });
    }, 500);

    setTimeout(() => {
      addToast({
        message: 'Here is some information.',
        type: 'info',
      });
    }, 1000);

    setTimeout(() => {
      addToast({
        message: 'Please be careful.',
        type: 'warning',
      });
    }, 1500);
  };

  return (
    <Button variant="outline" onClick={showToasts}>
      Test Toasts
    </Button>
  );
};
