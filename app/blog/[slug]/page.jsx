import { getDb } from '@/lib/db/mongodb';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import ListingImage from '@/components/ListingImage';
import Breadcrumbs from '@/components/Breadcrumbs';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const db = await getDb();
    const blog = await db.collection('blogs').findOne({ slug });
    if (!blog) return { title: 'Article Not Found — Bali Luxe' };
    const image = blog.coverImage || blog.image || '/images/home/hero-sunset-beach.webp';
    return {
      title: `${blog.title} — Bali Luxe Journal`,
      description: blog.excerpt || blog.summary || `Read ${blog.title} on the Bali Luxe Journal.`,
      alternates: { canonical: `/blog/${slug}` },
      openGraph: {
        type: 'article',
        title: `${blog.title} — Bali Luxe Journal`,
        description: blog.excerpt || blog.summary || `Read ${blog.title} on the Bali Luxe Journal.`,
        url: `/blog/${slug}`,
        images: [{ url: image }],
      },
    };
  } catch {
    return { title: 'Bali Luxe Journal' };
  }
}

// Pre-generate the article routes for known slugs so they're fast; dynamic fallback covers new ones.
export async function generateStaticParams() {
  try {
    const db = await getDb();
    const rows = await db.collection('blogs').find({}, { projection: { slug: 1 } }).toArray();
    return rows.map((r) => ({ slug: r.slug }));
  } catch {
    return [];
  }
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  let blog;
  let related = [];
  try {
    const db = await getDb();
    blog = await db.collection('blogs').findOne({ slug });
    if (blog) {
      related = await db
        .collection('blogs')
        .find({ slug: { $ne: slug } })
        .sort({ publishedAt: -1 })
        .limit(3)
        .toArray();
    }
  } catch {
    blog = null;
  }

  if (!blog) notFound();

  const body = (blog.body || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article style={{ background: 'var(--ivory)', paddingBottom: '96px' }}>
      <section className="section-lg section-warm" style={{ padding: '64px 0 48px' }}>
        <div className="wrap" style={{ maxWidth: '860px' }}>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Journal', href: '/blog' },
              { label: blog.title },
            ]}
          />
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              fontWeight: 600,
              marginBottom: '20px',
            }}
          >
            <ArrowLeft size={14} /> Back to Journal
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ fontSize: '11px', letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--bronze-deep)', fontWeight: 700 }}>
              {blog.tag || 'Editorial Insight'}
            </span>
            {blog.publishedAt && (
              <>
                <span style={{ color: 'var(--line)' }}>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--muted)' }}>
                  <Calendar size={13} />
                  {new Date(blog.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </>
            )}
          </div>

          <h1
            className="display"
            style={{
              fontSize: 'clamp(36px, 5.2vw, 56px)',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              marginBottom: '20px',
              color: 'var(--ink)',
            }}
          >
            {blog.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: 'var(--muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <User size={14} />
              <span>By <strong style={{ color: 'var(--ink)' }}>{blog.author || 'Bali Luxe Team'}</strong></span>
            </span>
          </div>
        </div>
      </section>

      {blog.coverImage?.publicId && (
        <div className="wrap" style={{ maxWidth: '980px', margin: '40px auto 48px' }}>
          <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-hover)', border: '1px solid var(--line)' }}>
            <ListingImage
              src={blog.coverImage.publicId}
              alt={blog.title}
              width={1200}
              height={675}
              priority
              crop={{ type: 'auto', source: true }}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      )}

      <section style={{ padding: '0 0 64px' }}>
        <div className="wrap" style={{ maxWidth: '820px' }}>
          <div style={{ fontSize: '17.5px', lineHeight: '1.85', color: '#1c2029' }}>
            {body.map((p, i) => (
              <p key={i} style={{ marginBottom: '24px' }}>
                {p}
              </p>
            ))}
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: '72px', borderTop: '1px solid var(--line)', paddingTop: '48px' }}>
              <div className="eyebrow" style={{ marginBottom: '12px' }}>Curated Reading</div>
              <h2 className="display" style={{ fontSize: '30px', marginBottom: '28px' }}>
                More Stories from Uluwatu
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="card"
                    style={{ padding: '24px', textDecoration: 'none' }}
                  >
                    <div style={{ fontSize: '10.5px', letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--bronze-deep)', fontWeight: 700, marginBottom: '8px' }}>
                      {r.tag || 'Insight'}
                    </div>
                    <div className="display" style={{ fontSize: '19px', color: 'var(--ink)', lineHeight: 1.25 }}>
                      {r.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
