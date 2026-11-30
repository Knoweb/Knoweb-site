export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image: string;
  tags: string[];
  featured?: boolean;
}

export interface BlogCategory {
  name: string;
  slug: string;
  count: number;
}

export interface FeaturedProject {
  title: string;
  category: string;
  image: string;
  href: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { name: 'Web Development', slug: 'web-development', count: 2 },
  { name: 'SEO & Digital Marketing', slug: 'seo-and-digital-marketing', count: 2 },
  { name: 'Cloud Providers', slug: 'cloud-providers', count: 1 },
  { name: 'DevOps & Maintenance', slug: 'devops-maintenance', count: 1 },
  { name: 'Cybersecurity', slug: 'cybersecurity', count: 1 },
  { name: 'Artificial Intelligence & Machine Learning', slug: 'artificial-intelligence-and-machine-learning', count: 1 },
  { name: 'Hardware & IoT', slug: 'hardware-and-io-t', count: 1 },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: 'Ginum ERP',
    category: 'Financial Intelligence',
    image: '/ginum-dashboard-bg.jpg',
    href: '/saas',
  },
  {
    title: 'Anawuma Platform',
    category: 'QR Ordering & POS',
    image: '/anawuma-dashboard-bg.jpg',
    href: '/saas',
  },
  {
    title: 'PirisaHR',
    category: 'Payroll & HR Suite',
    image: '/pirisahr-dashboard-bg.jpg',
    href: '/saas',
  },
  {
    title: 'Thanayama System',
    category: 'Hospitality Management',
    image: '/thanayama-dashboard-bg.jpg',
    href: '/saas',
  },
  {
    title: 'QuickAssist AI',
    category: 'Rapid Tech Support',
    image: '/card5.jpg',
    href: '/quickassist',
  },
  {
    title: 'Custom Engineering',
    category: 'Enterprise Scalability',
    image: '/services.jpg',
    href: '/services',
  },
];

export const BLOG_POSTS: BlogPost[] = [];

