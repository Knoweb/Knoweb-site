import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, BlogPost } from '@/data/blogData';
import { fetchStrapiBlogBySlug, fetchStrapiBlogs } from '@/lib/strapi';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  try {
    const livePosts = await fetchStrapiBlogs();
    return livePosts.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const strapiPost = await fetchStrapiBlogBySlug(slug);
  const post = strapiPost || BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Article Not Found — Knoweb Insights',
    };
  }

  return {
    title: post.title.trim(),
    description: post.excerpt.length > 160 ? `${post.excerpt.slice(0, 157).trim()}...` : post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: 'article',
      siteName: 'Knoweb Solutions',
      url: `/blogs/${post.slug}`,
      title: post.title.trim(),
      images: [post.image || '/hero-dashboard.png'],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const strapiPost = await fetchStrapiBlogBySlug(slug);
  const post = strapiPost || BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Related posts (from live Strapi posts)
  const allPosts = await fetchStrapiBlogs();
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title.trim(),
    datePublished: new Date(post.date).toISOString().slice(0, 10),
    author: { '@type': 'Person', name: post.author.name },
    publisher: { '@type': 'Organization', name: 'Knoweb Solutions', url: 'https://www.knowebsolutions.com' },
    mainEntityOfPage: `https://www.knowebsolutions.com/blogs/${post.slug}`,
    ...(post.image ? { image: post.image } : {}),
  };

  const isAvatarUrl =
    post.author.avatar &&
    (post.author.avatar.startsWith('http') || post.author.avatar.startsWith('/'));
  const isFavicon =
    isAvatarUrl &&
    (post.author.avatar.endsWith('.ico') || post.author.avatar.includes('favicon'));
  const authorInitials =
    post.author.name
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'KW';

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      {/* ── Article Hero Header ── */}
      <section
        style={{
          backgroundColor: '#050811',
          background: 'linear-gradient(135deg, #050811 0%, #09182B 50%, #0D203B 100%)',
          color: '#FFFFFF',
          padding: '130px 0 65px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient Pulsating Glow (Electric Cyan / Violet) */}
        <div
          style={{
            position: 'absolute',
            top: '10%',
            right: '12%',
            width: '520px',
            height: '520px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.16) 0%, rgba(0, 229, 255, 0.08) 42%, transparent 70%)',
            pointerEvents: 'none',
            filter: 'blur(50px)',
            zIndex: 1,
          }}
        />

        <div className="container-max" style={{ position: 'relative', zIndex: 2 }}>
          {/* Breadcrumbs matching other Heroes */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              marginBottom: '20px',
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            <Link
              href="/"
              style={{
                color: '#00E5FF',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.2s ease',
              }}
            >
              Home
            </Link>
            <span style={{ color: 'rgba(255, 255, 255, 0.35)' }}>/</span>
            <Link
              href="/blogs"
              style={{
                color: '#00E5FF',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.2s ease',
              }}
            >
              Blogs
            </Link>
            <span style={{ color: 'rgba(255, 255, 255, 0.35)' }}>/</span>
            <span style={{ color: '#E2E8F0', fontWeight: 500 }}>{post.category}</span>
          </div>

          {/* Category Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '20px',
              background: 'rgba(0, 229, 255, 0.1)',
              border: '1px solid rgba(0, 229, 255, 0.35)',
              color: '#38BDF8',
              fontSize: '0.78rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '18px',
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            {post.category}
          </div>

          {/* Main Article Title: Clean 300 weight typography matching 2nd screenshot */}
          <h1
            style={{
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontSize: 'clamp(2.4rem, 4.8vw, 4.2rem)',
              fontWeight: 300,
              lineHeight: 1.15,
              color: '#FFFFFF',
              letterSpacing: '-0.025em',
              marginBottom: '24px',
              maxWidth: '920px',
            }}
          >
            {post.title}
          </h1>

          {/* Meta Author Info */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
              color: '#94A3B8',
              fontSize: '0.9rem',
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {isAvatarUrl && !isFavicon ? (
                <div
                  style={{
                    position: 'relative',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              ) : (
                <span
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #004FEB, #38BDF8)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    flexShrink: 0,
                  }}
                >
                  {authorInitials}
                </span>
              )}
              <div>
                <strong style={{ color: '#FFFFFF', display: 'block' }}>{post.author.name}</strong>
                <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{post.author.role}</span>
              </div>
            </div>

            <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>

            <span>📅 {post.date}</span>

            <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>

            <span>⏱ {post.readTime}</span>
          </div>
        </div>
      </section>

      {/* ── Article Content ── */}
      <section style={{ padding: '60px 0 100px' }}>
        <div className="container-max" style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Back Button */}
          <div style={{ marginBottom: '32px' }}>
            <Link
              href="/blogs"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#004FEB',
                fontWeight: 600,
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              <span>← Back to all articles</span>
            </Link>
          </div>

          {/* Featured Image with Ambient Backdrop (Unclipped Diagrams & Graphics) */}
          {Boolean(post.image) && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '440px',
                borderRadius: '12px',
                overflow: 'hidden',
                marginBottom: '40px',
                border: '1px solid var(--border)',
                background: '#070C18',
              }}
            >
              {/* Ambient Blurred Backdrop */}
              <div
                style={{
                  position: 'absolute',
                  inset: -20,
                  backgroundImage: `url(${post.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'blur(30px) brightness(0.55)',
                  opacity: 0.85,
                  transform: 'scale(1.15)',
                }}
              />
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 900px"
                style={{ objectFit: 'contain', position: 'relative', zIndex: 1 }}
              />
            </div>
          )}

          {/* Key Excerpt Callout */}
          <div
            style={{
              padding: '24px 28px',
              borderRadius: '8px',
              background: 'rgba(0, 79, 235, 0.06)',
              borderLeft: '4px solid #004FEB',
              marginBottom: '36px',
            }}
          >
            <p
              style={{
                fontSize: '1.12rem',
                fontStyle: 'italic',
                color: 'var(--text-primary)',
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              &ldquo;{post.excerpt}&rdquo;
            </p>
          </div>

          {/* Body Paragraphs */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              color: 'var(--text-secondary)',
              marginBottom: '50px',
            }}
          >
            {post.content.map((paragraph, idx) => {
              const text = paragraph.trim();

              // Markdown H1 or H2 or Numbered Section: "## Heading" or "1. Introduction"
              const isH2 = /^#{1,2}\s+/.test(text) || (/^[0-9]+\.\s+[A-Z]/.test(text) && text.length < 100);
              if (isH2) {
                const headingText = text.replace(/^#{1,2}\s+/, '');
                return (
                  <h2
                    key={idx}
                    style={{
                      fontSize: '1.45rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginTop: idx === 0 ? '0' : '32px',
                      marginBottom: '12px',
                      paddingBottom: '8px',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    {headingText}
                  </h2>
                );
              }

              // Markdown H3 or Subsection: "### Subheading" or "1.1 Subheading"
              const isH3 = /^#{3,4}\s+/.test(text) || (/^[0-9]+\.[0-9]+\s+[A-Z]/.test(text) && text.length < 100);
              if (isH3) {
                const subHeadingText = text.replace(/^#{3,4}\s+/, '');
                return (
                  <h3
                    key={idx}
                    style={{
                      fontSize: '1.22rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginTop: '22px',
                      marginBottom: '8px',
                    }}
                  >
                    {subHeadingText}
                  </h3>
                );
              }

              // Bullet points (bullet characters like , -, *, etc.)
              if (/^[•\-\*]\s*/.test(text)) {
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'flex-start',
                      paddingLeft: '14px',
                      lineHeight: 1.7,
                    }}
                  >
                    <span style={{ color: '#004FEB', fontWeight: 800, fontSize: '1.2rem', lineHeight: '1.4' }}>•</span>
                    <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{text.replace(/^[•\-\*]\s*/, '')}</p>
                  </div>
                );
              }

              // Markdown image with optional caption: ![alt](url) or ![alt](url) Caption text
              const imgMatch = text.match(/!\[(.*?)\]\((https?:\/\/[^\s\)]+|\/[^\s\)]+)\)/);
              if (imgMatch) {
                const altText = imgMatch[1] || 'Blog illustration';
                let imgUrl = imgMatch[2];
                if (imgUrl.startsWith('/') && !imgUrl.startsWith('//')) {
                  imgUrl = `https://cms.knowebsolutions.com${imgUrl}`;
                }
                const caption = text.replace(imgMatch[0], '').trim();

                return (
                  <figure
                    key={idx}
                    style={{
                      margin: '28px 0',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)',
                        background: 'rgba(15, 23, 42, 0.5)',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={altText}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxHeight: '560px',
                          objectFit: 'contain',
                          display: 'block',
                          margin: '0 auto',
                        }}
                      />
                    </div>
                    {caption && (
                      <figcaption
                        style={{
                          marginTop: '12px',
                          fontSize: '0.92rem',
                          color: 'var(--text-muted)',
                          fontStyle: 'italic',
                          lineHeight: 1.5,
                        }}
                      >
                        {caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return <p key={idx}>{paragraph}</p>;
            })}
          </div>

          {/* Tags */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              paddingTop: '24px',
              borderTop: '1px solid var(--border)',
              marginBottom: '48px',
            }}
          >
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginRight: '8px' }}>
              Tags:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '5px 12px',
                  borderRadius: '16px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Bio Box */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              padding: '28px',
              borderRadius: '10px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              marginBottom: '60px',
            }}
          >
            {isAvatarUrl && !isFavicon ? (
              <div
                style={{
                  position: 'relative',
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            ) : (
              <span
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #004FEB, #38BDF8)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {authorInitials}
              </span>
            )}
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>
                Written by {post.author.name}
              </h4>
              <p style={{ fontSize: '0.86rem', color: '#004FEB', fontWeight: 600, marginBottom: '6px' }}>
                {post.author.role} at Knoweb Solutions
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Specializing in robust enterprise engineering, ERP architecture, and digital system modernizations
                for high-growth organizations.
              </p>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div>
              <h3
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  marginBottom: '24px',
                  paddingBottom: '12px',
                  borderBottom: '2px solid var(--border)',
                }}
              >
                Related Publications
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '24px',
                }}
              >
                {relatedPosts.map((rel: BlogPost) => (
                  <Link
                    key={rel.id}
                    href={`/blogs/${rel.slug}`}
                    style={{
                      textDecoration: 'none',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                  >
                    {Boolean(rel.image) && (
                      <div style={{ position: 'relative', height: '140px', background: '#0D203B' }}>
                        <Image
                          src={rel.image}
                          alt={rel.title}
                          fill
                          sizes="300px"
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                    )}
                    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <span style={{ fontSize: '0.76rem', color: '#004FEB', fontWeight: 700, marginBottom: '6px' }}>
                        {rel.category}
                      </span>
                      <h4
                        style={{
                          fontSize: '0.95rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          lineHeight: 1.35,
                          marginBottom: '8px',
                        }}
                      >
                        {rel.title}
                      </h4>
                      <span style={{ marginTop: 'auto', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {rel.date}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

