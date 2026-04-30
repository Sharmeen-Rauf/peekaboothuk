import { MetadataRoute } from 'next';

const DOMAIN = 'https://peekaboothpk.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/vogue-magazine-photo-booth-rental',
    '/360-photo-booth-rental',
    '/open-air-photo-booth-rental',
    '/digital-photo-booth-rental',
    '/get-a-quote',
    '/events',
    '/gallery',
    '/pricing',
    '/contact-us',
    '/about-us',
    '/karachi-photo-booth-rental',
    '/lahore-photo-booth-rental',
    '/islamabad-photo-booth-rental',
    '/photo-booth-rental-multan',
  ];

  const sitemap = routes.map((route) => ({
    url: `${DOMAIN}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return sitemap;
}
