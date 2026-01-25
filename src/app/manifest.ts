import { MetadataRoute } from 'next';
import { getAssetPath } from '@/lib/utils';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'EduPlatform',
    short_name: 'EduPlatform',
    description:
      'A comprehensive education platform template for courses, faculty, and blog.',
    start_url: getAssetPath('/'),
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0447a4',
    icons: [
      {
        src: getAssetPath('/logo.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
