import Link from 'next/link'
import { prisma } from '@/lib/db'
import ProductCard from '@/components/ProductCard'
import HeroSection from '@/components/HeroSection'

async function getFeaturedProducts() {
  try {
    return await prisma.product.findMany({
      where: { isActive: true },
      take: 8,
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    return []
  }
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(1.35rem, 3.5vw, 2rem)',
    fontWeight: 500,
    color: '#4A2E2E',
    marginTop: '0.75rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  }}>
    {children}
  </h2>
)

export default async function HomePage() {
  const products = await getFeaturedProducts()

  return (
    <div>
      <HeroSection />

      {/* ── Featured Products ────────────────────── */}
      <section style={{ background: 'linear-gradient(180deg, #F5EDE0, #FAF5EE)', padding: '5rem 1.5rem' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-3">New Arrivals</p>
            <div className="divider-gold">
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: '#C4A054' }}>✦</span>
            </div>
            <H2>Handpicked Just for You</H2>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="glass-card inline-block px-8 py-6">
                <p style={{ color: '#A88070', fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>
                  Products coming soon
                </p>
                <Link href="/admin" className="btn-gold mt-4 inline-flex">
                  Go to Admin Panel
                </Link>
              </div>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/products" className="btn-outline-gold">
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Us ──────────────────────────────── */}
      <section style={{ background: 'var(--color-cream)', padding: '5rem 1.5rem' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Our Promise</p>
            <div className="divider-gold">
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: '#C4A054' }}>✦</span>
            </div>
            <H2>The Bangles &amp; Blossoms Difference</H2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Handcrafted', desc: 'Every bangle is lovingly crafted by skilled artisans carrying forward a tradition of decades.' },
              { num: '02', title: 'Premium Quality', desc: 'Only the finest materials — glass, lac, and metals — selected for lasting brilliance.' },
              { num: '03', title: 'Swift Delivery', desc: 'Same-day dispatch with velvet-cushioned packaging so your bangles arrive in perfect condition.' },
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 text-center" style={{ background: 'rgba(255,252,247,0.85)' }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.9rem',
                  fontWeight: 400,
                  letterSpacing: '0.1em',
                  background: 'linear-gradient(135deg, #C4A054, #DEC07A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '0.75rem',
                  lineHeight: 1,
                }}>
                  {item.num}
                </div>
                <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, #C4A054, transparent)',
                  marginBottom: '1rem', opacity: 0.45 }} />
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  color: '#4A2E2E',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '0.75rem',
                }}>
                  {item.title}
                </h3>
                <p style={{ color: '#A88070', fontSize: '0.875rem', lineHeight: 1.75, fontWeight: 300,
                  fontFamily: 'var(--font-sans)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, #2E1A1A, #3D2020)',
        padding: '5rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(to right, transparent, #C4A054, transparent)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(to right, transparent, #C4A054, transparent)' }} />

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <p className="section-label mb-3" style={{ color: '#C4A054' }}>Complimentary Delivery</p>
          <div className="divider-gold mb-4">
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: '#C4A054' }}>✦</span>
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'white',
            marginBottom: '0.75rem',
          }}>
            Free Shipping Above ₹499
          </h2>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '1rem',
            marginBottom: '2rem',
            fontWeight: 300,
          }}>
            Shop our full collection and enjoy doorstep delivery across India.
          </p>
          <Link href="/products" className="btn-gold">
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  )
}
