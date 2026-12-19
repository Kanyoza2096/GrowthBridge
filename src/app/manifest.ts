import type { MetadataRoute } from 'next';
import { publicConfig } from '@/lib/config/public';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: publicConfig.NEXT_PUBLIC_SITE_NAME,
    short_name: 'GrowthBridge',
    description: 'Youth Skills. Digital Solutions. Stronger Communities.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui'],
    orientation: 'portrait-primary',
    background_color: '#F8FAFC',
    theme_color: '#123B5D',
    categories: ['business', 'education', 'productivity'],
    icons: [
      { src: '/icons/icon-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any' },
      { src: '/icons/icon-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any' },
      { src: '/icons/icon-maskable.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'maskable' },
    ],
  };
}
