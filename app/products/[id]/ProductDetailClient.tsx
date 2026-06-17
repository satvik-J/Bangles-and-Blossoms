'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart, ArrowLeft, Check, Truck, RefreshCw, Shield } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'
import ProductCard from '@/components/ProductCard'
import { safeImageSrc } from '@/lib/utils'

interface Product {
  id: number
  name: string
  description: string
  price: number
  mrp: number
  imageUrl: string
  category: string
  stock: number
}

export default function ProductDetailClient({ product, related }: { product: Product; related: Product[] }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  function handleAdd() {
    addItem({ id: product.id, name: product.name, price: product.price,
      imageUrl: product.imageUrl, quantity: qty, category: product.category })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)', paddingBottom: '5rem', paddingTop: '5.5rem' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Back link — centered */}
        <div className="flex justify-center mb-8">
          <Link href="/products" className="inline-flex items-center gap-2"
            style={{ color: '#A88070', fontFamily: 'var(--font-sans)', fontSize: '0.72rem',
              letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
            <ArrowLeft size={14} strokeWidth={1.5} /> Back to Collection
          </Link>
        </div>

        {/* Main card */}
        <div className="glass-card overflow-hidden" style={{ background: 'rgba(255,252,247,0.95)' }}>
          <div className="grid md:grid-cols-2">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
              style={{ minHeight: '420px' }}
            >
              <Image src={safeImageSrc(product.imageUrl)} alt={product.name} fill
                className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              {discount > 0 && (
                <div style={{
                  position: 'absolute', top: '1rem', left: '1rem',
                  background: 'linear-gradient(135deg, #C4A054, #9B7D3A)',
                  color: '#FAF5EE', fontFamily: 'var(--font-sans)', fontSize: '0.7rem',
                  fontWeight: 600, letterSpacing: '0.08em', padding: '0.3rem 0.75rem',
                  borderRadius: '9999px',
                }}>
                  {discount}% OFF
                </div>
              )}
            </motion.div>

            {/* Details — centered */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col items-center text-center p-8 justify-center"
            >
              <p style={{
                fontFamily: 'var(--font-sans)', color: '#C4A054', fontSize: '0.68rem',
                letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.6rem',
              }}>
                {product.category}
              </p>

              {/* Gold divider */}
              <div style={{
                height: '1px', width: '40%', marginBottom: '0.8rem',
                background: 'linear-gradient(to right, transparent, #C4A054, transparent)',
                opacity: 0.5,
              }} />

              <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.4rem, 3.5vw, 2rem)',
                color: '#4A2E2E', lineHeight: 1.2,
                fontWeight: 400, marginBottom: '1.25rem',
              }}>
                {product.name}
              </h1>

              <div className="flex items-baseline justify-center gap-3 mb-1">
                <span style={{
                  fontFamily: 'var(--font-serif)', fontSize: '1.9rem',
                  background: 'linear-gradient(135deg, #9B7D3A, #C4A054)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text', fontWeight: 600,
                }}>
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.mrp > product.price && (
                  <span style={{ fontSize: '1rem', color: '#C0A090', textDecoration: 'line-through' }}>
                    ₹{product.mrp.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              {discount > 0 && (
                <span style={{
                  display: 'inline-block', marginBottom: '1rem',
                  fontFamily: 'var(--font-sans)', fontSize: '0.72rem',
                  color: '#9B7D3A', letterSpacing: '0.06em',
                }}>
                  You save ₹{(product.mrp - product.price).toLocaleString('en-IN')}
                </span>
              )}

              <p style={{
                color: '#7A5A5A', fontSize: '0.9rem', lineHeight: 1.75,
                marginBottom: '1.5rem', fontWeight: 300,
              }}>
                {product.description}
              </p>

              {/* Stock */}
              <div className="flex items-center justify-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full"
                  style={{ background: product.stock > 0 ? '#5A8A4A' : '#DC2626' }} />
                <span style={{
                  fontSize: '0.78rem',
                  color: product.stock > 0 ? '#5A8A4A' : '#DC2626',
                  fontFamily: 'var(--font-sans)', letterSpacing: '0.06em',
                }}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>

              {/* Qty selector — centered */}
              <div className="flex items-center justify-center gap-3 mb-5">
                <span style={{ fontFamily: 'var(--font-sans)', color: '#A88070',
                  fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Qty</span>
                <div className="flex items-center rounded-full overflow-hidden"
                  style={{ border: '1px solid rgba(196,160,84,0.3)', background: 'rgba(250,245,238,0.8)' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center cursor-pointer"
                    style={{ background: 'none', border: 'none', color: '#9B7D3A', fontSize: '1.1rem' }}>−</button>
                  <span style={{ minWidth: '2rem', textAlign: 'center', fontFamily: 'var(--font-serif)',
                    color: '#4A2E2E', fontSize: '0.95rem' }}>{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center cursor-pointer"
                    style={{ background: 'none', border: 'none', color: '#9B7D3A', fontSize: '1.1rem' }}>+</button>
                </div>
              </div>

              {/* Action buttons — centered */}
              <div className="flex justify-center gap-3 mb-6 w-full">
                <button
                  onClick={handleAdd}
                  disabled={product.stock === 0}
                  className="btn-outline-gold flex-1"
                  style={{ opacity: product.stock === 0 ? 0.5 : 1, maxWidth: 180 }}
                >
                  {added ? <><Check size={14} strokeWidth={1.5} /> Added</> : <><ShoppingCart size={14} strokeWidth={1.5} /> Add to Cart</>}
                </button>
                <Link
                  href="/checkout"
                  onClick={() => addItem({ id: product.id, name: product.name, price: product.price,
                    imageUrl: product.imageUrl, quantity: qty, category: product.category })}
                  className="btn-gold flex-1"
                  style={{ textDecoration: 'none', maxWidth: 180 }}
                >
                  Buy Now
                </Link>
              </div>

              {/* Guarantees — centered row */}
              <div className="grid grid-cols-3 gap-3 w-full">
                {[
                  { Icon: Truck, text: 'Free Delivery ₹499+' },
                  { Icon: RefreshCw, text: '7-Day Returns' },
                  { Icon: Shield, text: 'Secure Pay' },
                ].map(({ Icon, text }, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center"
                    style={{ background: 'rgba(250,245,238,0.7)', border: '1px solid rgba(196,160,84,0.15)' }}>
                    <Icon size={16} strokeWidth={1.5} style={{ color: '#C4A054' }} />
                    <p style={{ fontSize: '0.65rem', color: '#A88070', lineHeight: 1.3,
                      fontFamily: 'var(--font-sans)', letterSpacing: '0.04em' }}>{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related — centered header */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-10">
              <p className="section-label mb-3">You May Also Like</p>
              <div className="divider-gold">
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: '#C4A054' }}>✦</span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
