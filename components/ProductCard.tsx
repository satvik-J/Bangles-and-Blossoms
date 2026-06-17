'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { safeImageSrc } from '@/lib/utils'

interface Product {
  id: number
  name: string
  price: number
  mrp: number
  imageUrl: string
  category: string
  description: string
}

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart()
  const [wishlisted, setWishlisted] = useState(false)
  const [added, setAdded] = useState(false)
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault()
    addItem({ id: product.id, name: product.name, price: product.price,
      imageUrl: product.imageUrl, quantity: 1, category: product.category })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
    >
      <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
        <div
          className="group relative cursor-pointer"
          style={{
            background: 'white',
            borderRadius: '1.25rem',
            overflow: 'hidden',
            border: '1px solid rgba(196,160,84,0.15)',
            transition: 'all 0.35s ease',
            boxShadow: '0 2px 16px rgba(74,46,46,0.06)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-5px)'
            e.currentTarget.style.boxShadow = '0 20px 50px rgba(155,125,58,0.18)'
            e.currentTarget.style.borderColor = 'rgba(196,160,84,0.35)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 2px 16px rgba(74,46,46,0.06)'
            e.currentTarget.style.borderColor = 'rgba(196,160,84,0.15)'
          }}
        >
          {/* Image */}
          <div className="relative overflow-hidden" style={{ height: '230px' }}>
            <Image
              src={safeImageSrc(product.imageUrl)}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-600 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(160deg, transparent 50%, rgba(196,160,84,0.06))',
            }} />

            {discount > 0 && (
              <div style={{
                position: 'absolute', top: '0.75rem', left: '0.75rem',
                background: 'linear-gradient(135deg, #C4A054, #9B7D3A)',
                color: '#FAF5EE',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                padding: '0.28rem 0.65rem',
                borderRadius: '9999px',
              }}>
                {discount}% OFF
              </div>
            )}

            <button
              onClick={e => { e.preventDefault(); setWishlisted(v => !v) }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
              style={{
                background: 'rgba(250, 245, 238, 0.92)',
                border: '1px solid rgba(196,160,84,0.2)',
                boxShadow: '0 2px 10px rgba(74,46,46,0.1)',
              }}
              aria-label="Wishlist"
            >
              <Heart
                size={13}
                fill={wishlisted ? '#C4A054' : 'none'}
                stroke={wishlisted ? '#C4A054' : '#7A5050'}
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* Info — fully centered */}
          <div className="p-4 flex flex-col items-center text-center">
            <div style={{
              height: '1px',
              width: '50%',
              background: 'linear-gradient(to right, transparent, #C4A054, transparent)',
              marginBottom: '0.75rem',
              opacity: 0.45,
            }} />

            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.63rem',
              color: '#C4A054',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '0.35rem',
            }}>
              {product.category}
            </p>

            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1rem',
              color: '#4A2E2E',
              marginBottom: '0.6rem',
              lineHeight: 1.3,
              fontWeight: 500,
            }}>
              {product.name}
            </h3>

            <div className="flex items-center justify-center gap-2 mb-3.5">
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.1rem',
                background: 'linear-gradient(135deg, #9B7D3A, #C4A054)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 600,
              }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.mrp > product.price && (
                <span style={{ fontSize: '0.78rem', color: '#C0A090', textDecoration: 'line-through' }}>
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <button
              onClick={handleAdd}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full cursor-pointer transition-all duration-250"
              style={{
                background: added
                  ? 'linear-gradient(135deg, #5A8A4A, #3D6B36)'
                  : 'linear-gradient(135deg, #FAF5EE, #F0E4C4)',
                color: added ? 'white' : '#9B7D3A',
                border: '1.5px solid ' + (added ? 'transparent' : 'rgba(196,160,84,0.35)'),
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              <ShoppingCart size={13} strokeWidth={1.5} />
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
