import { MetadataRoute } from 'next';

// Required by the static export.
export const dynamic = 'force-static';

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
