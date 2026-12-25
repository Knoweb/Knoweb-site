import type { MetadataRoute } from 'next';
import { fetchStrapiBlogs } from '@/lib/strapi';

export const revalidate = 3600;

const BASE_URL = 'https://www.knowebsolutions.com';

const ROUTES = [
  '',
  '/services',
  '/saas',
  '/erp',
  '/solutions',
  '/products',
  '/custom-enterprise',
  '/quickassist',
  '/about',
  '/how-we-work',
  '/customer-success',
  '/blogs',
  '/resources',
  '/contact',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await fetchStrapiBlogs();
  return [
    ...ROUTES.map((route) => ({ url: `${BASE_URL}${route || '/'}` })),
    ...posts.map((post) => ({
      url: `${BASE_URL}/blogs/${post.slug}`,
      lastModified: new Date(post.date),
    })),
  ];
}
