import React, { useEffect, useState } from 'react';
import { useNavigation } from 'react-router-dom';

import ProgressBar from '../Features/ProgressBar';

const TopLoadingBar: React.FC = () => {
  const navigation = useNavigation();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (navigation.state === 'loading') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(true);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(10);
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return prev;
          return prev + Math.random() * 10;
        });
      }, 300);
    } else {
      setProgress(100);
      const timeout = setTimeout(() => {
        setIsVisible(false);
        setProgress(0);
      }, 300);
      return () => clearTimeout(timeout);
    }

    return () => clearInterval(interval);
  }, [navigation.state]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1 pointer-events-none">
      <ProgressBar 
        value={progress} 
        size="sm" 
        className="rounded-none" 
        colorClassName="bg-primary-600 shadow-[0_0_10px_rgba(var(--primary-600),0.5)]"
      />
    </div>
  );
};

export default TopLoadingBar;
