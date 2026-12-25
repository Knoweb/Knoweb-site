import type { MetadataRoute } from 'next';

// '*' also covers AI search crawlers such as OAI-SearchBot, PerplexityBot and Claude-SearchBot.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://www.knowebsolutions.com/sitemap.xml',
  };
}
