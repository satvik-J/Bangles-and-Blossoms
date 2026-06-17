'use client'

import Link from 'next/link'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(160deg, #201B18 0%, #2B2521 55%, #322A25 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Gold shimmer top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(to right, transparent, #C4A054, #DEC07A, #C4A054, transparent)',
      }} />
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '-80px', left: '12%',
        width: 480, height: 220,
        background: 'radial-gradient(ellipse, rgba(196,160,84,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="max-w-6xl mx-auto px-6 py-14 relative z-10">

        {/* ── Top: Brand (left) + Quick Links + Contact ── */}
        <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr] gap-10 md:gap-8 mb-12 text-left">

          {/* Brand block */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {/* Monogram */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0"
                style={{
                  border: '1px solid rgba(196,160,84,0.4)',
                  background: 'rgba(196,160,84,0.08)',
                }}>
                <span style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #9B7D3A, #C4A054, #DEC07A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  B&amp;B
                </span>
              </div>
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#F5EEE3',
                  lineHeight: 1.2,
                }}>
                  Bangles &amp; Blossoms
                </h3>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.55rem',
                  color: '#C4A054',
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                }}>
                  Fine Handcrafted Bangles
                </span>
              </div>
            </div>

            <p style={{
              fontFamily: 'var(--font-sans)',
              color: 'rgba(245,238,227,0.55)',
              fontSize: '0.875rem',
              lineHeight: 1.8,
              maxWidth: 340,
              marginBottom: '1.5rem',
              fontWeight: 300,
            }}>
              Each bangle tells a story of artistry, grace, and timeless tradition.
            </p>

            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
              ].map(({ Icon, label }, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
                  style={{ border: '1px solid rgba(196,160,84,0.3)', background: 'rgba(196,160,84,0.06)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(196,160,84,0.2)'
                    e.currentTarget.style.borderColor = 'rgba(196,160,84,0.6)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(196,160,84,0.06)'
                    e.currentTarget.style.borderColor = 'rgba(196,160,84,0.3)'
                  }}
                  aria-label={label}
                >
                  <Icon size={15} color="rgba(245,238,227,0.75)" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.24em',
              textTransform: 'uppercase', color: '#C4A054', marginBottom: '1.1rem' }}>
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5">
              {[
                { href: '/', label: 'Home' },
                { href: '/products', label: 'Shop All' },
                { href: '/cart', label: 'My Cart' },
                { href: '/checkout', label: 'Checkout' },
              ].map(l => (
                <Link key={l.href} href={l.href}
                  style={{ fontFamily: 'var(--font-sans)', color: 'rgba(245,238,227,0.55)',
                    fontSize: '0.85rem', textDecoration: 'none', fontWeight: 300, transition: 'color 0.2s', width: 'fit-content' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#DEC07A')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,238,227,0.55)')}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.24em',
              textTransform: 'uppercase', color: '#C4A054', marginBottom: '1.1rem' }}>
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { Icon: Mail, text: 'hello@banglesblossoms.in' },
                { Icon: Phone, text: '+91 98765 43210' },
                { Icon: MapPin, text: 'Mumbai, Maharashtra' },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="flex items-center gap-2.5"
                  style={{ color: 'rgba(245,238,227,0.55)', fontSize: '0.82rem', fontWeight: 300 }}>
                  <Icon size={13} color="#C4A054" style={{ flexShrink: 0 }} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(196,160,84,0.15)', paddingTop: '1.5rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'rgba(245,238,227,0.4)', fontWeight: 300 }}>
            © 2024 Bangles &amp; Blossoms. Crafted with love in India.
          </p>
          <div className="flex items-center gap-1.5"
            style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', color: 'rgba(196,160,84,0.65)', letterSpacing: '0.06em' }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#C4A054', display: 'inline-block', opacity: 0.5 }} />
            <span>Secure Payments</span>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#C4A054', display: 'inline-block', opacity: 0.5, marginLeft: 8 }} />
            <span>Easy Returns</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
