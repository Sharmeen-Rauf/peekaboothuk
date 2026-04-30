import { MetadataRoute } from 'next';

const DOMAIN = 'https://peekaboothpk.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/portal', '/api/'],
    },
    sitemap: `${DOMAIN}/sitemap.xml`,
  };
}
