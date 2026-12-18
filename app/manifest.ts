import type { MetadataRoute } from 'next';
import { IMG_VERSION } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Younes Alturkey · AI-Native Engineering Lead',
    short_name: 'Younes',
    description: 'Younes Alturkey, AI-Native Engineering Lead in Riyadh and Jeddah. Leads engineering teams and builds AI agents.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#050b16',
    theme_color: '#050b16',
    icons: [
      { src: `/icon-192.png?v=${IMG_VERSION}`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `/icon-512.png?v=${IMG_VERSION}`, sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
