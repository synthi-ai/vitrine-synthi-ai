import { MetadataRoute } from 'next';

// Required by the static export.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://synthi-ai.com';
  const lastModified = new Date();

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about/`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/enterprise/`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/labs/`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/solutions/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
