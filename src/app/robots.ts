import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://synthi-ai.com/sitemap.xml',
    host: 'https://synthi-ai.com',
  };
}
