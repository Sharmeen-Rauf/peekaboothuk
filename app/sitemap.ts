import { MetadataRoute } from 'next';

const DOMAIN = 'https://peekaboothuk.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/vogue-magazine-photo-booth-rental',
    '/360-photo-booth-rental',
    '/open-air-photo-booth-rental',
    '/digital-photo-booth-rental',
    '/wedding-photo-booth-rental',
    '/corporate-event-photo-booth-rental',
    '/party-photo-booth-rental',
    '/birthday-photo-booth-rental',
    '/photo-booths',
    '/ai-studio',
    '/get-a-quote',
    '/events',
    '/gallery',
    '/pricing',
    '/contact-us',
    '/about-us',
    '/blogs',
    '/faqs',
    '/locations',
    '/photo-booth-rental-london',
    '/photo-booth-rental-birmingham',
    '/photo-booth-rental-manchester',
    '/photo-booth-rental-leeds',
    '/terms-and-conditions',
    '/privacy-policy',
  ];

  const sitemap = routes.map((route) => ({
    url: `${DOMAIN}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return sitemap;
}
