import type { Metadata } from 'next';
import BlogsPageClient from '@/components/blogs/BlogsPageClient';
import { fetchStrapiBlogs } from '@/lib/strapi';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Software, ERP & Digital Growth Blog',
  description:
    'Practical articles from Knoweb on software, ERP, SEO, cloud, cybersecurity and website performance for business owners and technology teams.',
  alternates: { canonical: '/blogs' },
  openGraph: {
    type: 'website',
    siteName: 'Knoweb Solutions',
    url: '/blogs',
    title: 'Software, ERP & Digital Growth Blog',
    description:
      'Practical articles from Knoweb on software, ERP, SEO, cloud, cybersecurity and website performance for business owners and technology teams.',
    images: ['/hero-dashboard.png'],
  },
};

export default async function BlogsPage() {
  const posts = await fetchStrapiBlogs();
  return <BlogsPageClient posts={posts} />;
}
