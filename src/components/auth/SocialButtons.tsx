'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/ui/Icons';
import { useDemoModal } from '@/hooks/useDemoModal';

interface SocialButtonsProps {
  isLoading?: boolean;
}

export const SocialButtons: React.FC<SocialButtonsProps> = ({ isLoading }) => {
  const { showModal } = useDemoModal();

  const handleSocialClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    provider: 'google' | 'apple'
  ) => {
    e.preventDefault();
    showModal({
      triggerType: 'social',
      title: `Sign in with ${provider === 'google' ? 'Google' : 'Apple'}`,
      description: `This would normally redirect you to ${provider === 'google' ? "Google's" : "Apple's"} OAuth login page. Since this is a demo, we've intercepted the request.`,
    });
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <Button
        variant="outline"
        type="button"
        disabled={isLoading}
        onClick={(e) => handleSocialClick(e, 'google')}
        className="w-full"
      >
        <Icons.google className="mr-2 h-4 w-4" />
        Google
      </Button>
      <Button
        variant="outline"
        type="button"
        disabled={isLoading}
        onClick={(e) => handleSocialClick(e, 'apple')}
        className="w-full"
      >
        <Icons.apple className="mr-2 h-4 w-4" />
        Apple
      </Button>
    </div>
  );
};
