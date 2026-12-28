import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Our Story — Since 2023',
    short_name: 'Our Story',
    description: 'A private paper-cutout anniversary keepsake.',
    start_url: '/',
    display: 'standalone',
    background_color: '#141118',
    theme_color: '#141118',
    orientation: 'portrait',
  };
}
