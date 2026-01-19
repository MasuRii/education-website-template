import { motion } from 'framer-motion';
import React, { useState } from 'react';

import { cn } from '../../utils/cn';
import { Spinner } from '../UI';

interface VideoPlayerProps {
  url: string;
  title?: string;
  className?: string;
}

/**
 * A responsive video player component that supports YouTube embeds.
 */
const VideoPlayer: React.FC<VideoPlayerProps> = ({ url, title, className }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  /**
   * Transforms a standard YouTube URL into an embed URL if necessary.
   */
  const getEmbedUrl = (videoUrl: string) => {
    if (!videoUrl) return '';

    if (videoUrl.includes('youtube.com/embed/')) {
      return videoUrl;
    }

    // Extract video ID from common YouTube URL formats
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = videoUrl.match(regExp);

    if (match?.[2] && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }

    return videoUrl;
  };

  const embedUrl = getEmbedUrl(url);

  if (!embedUrl) {
    return (
      <div
        className={cn(
          'flex aspect-video w-full items-center justify-center rounded-xl bg-gray-100 text-gray-400',
          className
        )}
      >
        <span>No video available</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-xl bg-black shadow-lg group',
        className
      )}
    >
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-10">
          <Spinner size="lg" variant="primary" />
        </div>
      )}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="aspect-video w-full"
      >
        <iframe
          src={embedUrl}
          title={title || 'Video player'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          onLoad={() => setIsLoaded(true)}
          className="h-full w-full border-0"
        />
      </motion.div>
    </div>
  );
};

export default VideoPlayer;
