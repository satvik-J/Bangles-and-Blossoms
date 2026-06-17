'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const categories = [
  { name: 'Glass Bangles', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80', slug: 'Glass' },
  { name: 'Lac Bangles',   image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&q=80', slug: 'Lac' },
  { name: 'Metal Bangles', image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&q=80', slug: 'Metal' },
  { name: 'Designer',      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80', slug: 'Designer' },
]

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href={`/products?category=${cat.slug}`} style={{ textDecoration: 'none' }} className="group block">
            <div
              className="relative overflow-hidden cursor-pointer"
              style={{
                borderRadius: '1.25rem',
                height: '200px',
                border: '1px solid rgba(196,160,84,0.15)',
                transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                boxShadow: '0 4px 20px rgba(74,46,46,0.08)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)'
                ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 50px rgba(155,125,58,0.22)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(74,46,46,0.08)'
              }}
            >
              <Image
                src={cat.image} alt={cat.name} fill
                className="object-cover transition-transform duration-600 group-hover:scale-108"
                style={{ transition: 'transform 0.6s ease' }}
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              {/* Gradient overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(74,46,46,0.78) 0%, rgba(74,46,46,0.1) 50%, transparent 100%)',
              }} />
              {/* Gold shimmer line */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                height: '2px',
                background: 'linear-gradient(to right, transparent, #C4A054, #DEC07A, #C4A054, transparent)',
                opacity: 0,
                transition: 'opacity 0.3s ease',
              }}
                className="group-hover:opacity-100"
              />
              {/* Label */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '1.25rem 1rem',
                display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
              }}>
                <span style={{
                  fontFamily: 'var(--font-serif)',
                  color: 'white',
                  fontSize: '1.05rem',
                  fontWeight: 500,
                  letterSpacing: '0.02em',
                }}>
                  {cat.name}
                </span>
                <span style={{
                  fontFamily: 'var(--font-sans)',
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  marginTop: '0.2rem',
                  transition: 'color 0.3s',
                }}
                  className="group-hover:text-yellow-200"
                >
                  Explore →
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
