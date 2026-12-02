import { getDb } from '@/lib/db/mongodb';
import Link from 'next/link';
import ListingImage from '@/components/ListingImage';
import NewsletterForm from '@/components/NewsletterForm';
import { Calendar, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'The Bali Luxe Journal — Villa Management & Real Estate Insights',
  description:
    'Editorial insights on Bali luxury villa management, rental yield strategy, interior staging, and property investment across Uluwatu, Canggu, and Ubud.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'The Bali Luxe Journal — Villa Management & Real Estate Insights',
    description:
      'Editorial insights on Bali luxury villa management, rental yield strategy, and property investment.',
    url: '/blog',
    images: [{ url: '/images/home/hero-sunset-beach.webp' }],
  },
};

async function getBlogs() {
  try {
    const db = await getDb();
    const blogs = await db.collection('blogs').find().sort({ publishedAt: -1 }).toArray();
    return JSON.parse(JSON.stringify(blogs));
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <>
      <section className="section-lg section-warm">
        <div className="wrap">
          <div className="eyebrow" style={{ marginBottom: '14px' }}>Editorial &amp; Insights</div>
          <h1 className="display" style={{ marginBottom: '16px', lineHeight: 1.05 }}>
            The Bali Luxe Journal
          </h1>
          <p style={{ fontSize: '17px', color: 'var(--muted)', maxWidth: '680px', lineHeight: 1.75 }}>
            Reflections on architecture, clifftop living, and Bali real estate — authored directly by the team stewarding the island&apos;s most distinguished estates.
          </p>
        </div>
      </section>

      <section className="section-lg">
        <div className="wrap">
          {blogs.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>
              Stories on Uluwatu living and Bali real estate are being curated.
            </p>
          ) : (
            <div className="grid g2" style={{ gap: '32px' }}>
              {blogs.map((post) => {
                const cover = post.coverImage?.publicId || 'cld-sample-5';
                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="card"
                    style={{ textDecoration: 'none' }}
                  >
                    <div className="im" style={{ height: '260px' }}>
                      <ListingImage
                        src={cover}
                        alt={post.title}
                        width={800}
                        height={500}
                        crop={{ type: 'auto', source: true }}
                      />
                    </div>
                    <div className="bd" style={{ padding: '30px 32px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                        <span style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--bronze-deep)', fontWeight: 700 }}>
                          {post.tag || 'Uluwatu Living'}
                        </span>
                        {post.publishedAt && (
                          <>
                            <span style={{ color: 'var(--line)' }}>•</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--muted)' }}>
                              <Calendar size={12} />
                              {new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </>
                        )}
                      </div>

                      <h2 className="display" style={{ marginBottom: '12px', color: 'var(--ink)' }}>
                        {post.title}
                      </h2>
                      <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: '1.75', marginBottom: '24px' }}>
                        {post.excerpt}
                      </p>
                      <div
                        style={{
                          marginTop: 'auto',
                          paddingTop: '16px',
                          borderTop: '1px solid var(--line)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '12px',
                          letterSpacing: '1.2px',
                          textTransform: 'uppercase',
                          color: 'var(--ink)',
                          fontWeight: 700,
                        }}
                      >
                        <span>Read Full Story</span>
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-lg section-dark" style={{ padding: '0' }}>
        <div className="wrap" style={{ maxWidth: '720px', textAlign: 'center', paddingTop: '104px', paddingBottom: '104px' }}>
          <div className="eyebrow" style={{ color: 'var(--bronze-light)', marginBottom: '14px' }}>The Private Dispatch</div>
          <h2 className="display" style={{ color: '#fff', marginBottom: '14px' }}>
            Get curated editorial stories into your inbox
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '32px', fontSize: '15.5px', lineHeight: 1.7 }}>
            Off-market clifftop opportunities, newly listed sanctuaries, and Bali architectural insights.
          </p>
          <div style={{ maxWidth: '480px', margin: '0 auto' }}>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
