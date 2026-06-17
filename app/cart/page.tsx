'use client'

import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import { safeImageSrc } from '@/lib/utils'

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--color-cream)', padding: '2rem', paddingTop: '6rem' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card text-center px-12 py-14"
        >
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', color: '#C4A054',
            opacity: 0.35, marginBottom: '1rem' }}>✦</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.6rem', fontWeight: 400, marginBottom: '0.75rem' }}>
            Your Cart is Empty
          </h2>
          <p style={{ color: '#A88070', fontSize: '0.875rem', marginBottom: '1.75rem', fontWeight: 300 }}>
            Discover our handcrafted collection and find something beautiful.
          </p>
          <Link href="/products" className="btn-gold">
            <ShoppingBag size={15} strokeWidth={1.5} />
            Shop Now
          </Link>
        </motion.div>
      </div>
    )
  }

  const shipping = totalPrice >= 499 ? 0 : 60
  const total = totalPrice + shipping

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)', paddingBottom: '5rem', paddingTop: '5.5rem' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex justify-center mb-6">
          <Link href="/products" className="inline-flex items-center gap-2"
            style={{ color: '#A88070', fontFamily: 'var(--font-sans)', fontSize: '0.72rem',
              letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
            <ArrowLeft size={14} strokeWidth={1.5} /> Continue Shopping
          </Link>
        </div>

        <div className="text-center mb-8">
          <p className="section-label mb-2">Your Selection</p>
          <div className="divider-gold mb-3">
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: '#C4A054' }}>✦</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E',
            fontSize: 'clamp(1.8rem, 4.5vw, 2.6rem)', fontWeight: 400 }}>
            Shopping Cart
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16, height: 0, marginBottom: 0 }}
                  className="glass-card p-4 flex gap-4 items-center"
                  style={{ background: 'rgba(255,252,247,0.9)' }}
                >
                  <div className="relative flex-shrink-0"
                    style={{ width: 88, height: 88, borderRadius: '0.875rem', overflow: 'hidden',
                      border: '1px solid rgba(196,160,84,0.15)' }}>
                    <Image src={safeImageSrc(item.imageUrl)} alt={item.name} fill className="object-cover" sizes="88px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '0.95rem',
                      fontWeight: 500, marginBottom: '0.2rem', lineHeight: 1.3 }}>
                      {item.name}
                    </p>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', color: '#C4A054',
                      letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                      {item.category}
                    </p>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center rounded-full overflow-hidden"
                        style={{ border: '1px solid rgba(196,160,84,0.3)', background: 'rgba(250,245,238,0.8)' }}>
                        <button
                          onClick={() => item.quantity > 1 ? updateQty(item.id, item.quantity - 1) : removeItem(item.id)}
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                          style={{ background: 'none', border: 'none', color: '#9B7D3A', fontSize: '1rem' }}>−</button>
                        <span style={{ minWidth: '1.8rem', textAlign: 'center', fontFamily: 'var(--font-serif)',
                          fontSize: '0.95rem', color: '#4A2E2E' }}>{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                          style={{ background: 'none', border: 'none', color: '#9B7D3A', fontSize: '1rem' }}>+</button>
                      </div>
                      <span style={{
                        fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 500,
                        background: 'linear-gradient(135deg, #9B7D3A, #C4A054)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                      }}>
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)}
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
                    style={{ background: 'rgba(74,46,46,0.05)', border: '1px solid rgba(74,46,46,0.1)', color: '#A88070' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(196,160,84,0.12)'; e.currentTarget.style.color = '#9B7D3A' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(74,46,46,0.05)'; e.currentTarget.style.color = '#A88070' }}
                    aria-label="Remove">
                    <Trash2 size={13} strokeWidth={1.5} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div>
            <div className="glass-card p-6 sticky top-24" style={{ background: 'rgba(255,252,247,0.95)' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.1rem',
                fontWeight: 500, marginBottom: '1.25rem' }}>
                Order Summary
              </h2>

              <div style={{ height: '1px', background: 'linear-gradient(to right, #C4A054, transparent)',
                marginBottom: '1rem', opacity: 0.4 }} />

              <div className="flex flex-col gap-3 mb-4">
                {[
                  { label: 'Subtotal', val: `₹${totalPrice.toLocaleString('en-IN')}` },
                  { label: 'Shipping', val: shipping === 0 ? 'FREE' : `₹${shipping}` },
                ].map(r => (
                  <div key={r.label} className="flex justify-between">
                    <span style={{ color: '#A88070', fontSize: '0.875rem', fontFamily: 'var(--font-sans)' }}>{r.label}</span>
                    <span style={{
                      fontFamily: 'var(--font-serif)',
                      color: r.val === 'FREE' ? '#5A8A4A' : '#4A2E2E',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                    }}>{r.val}</span>
                  </div>
                ))}
                {shipping > 0 && (
                  <p style={{ fontSize: '0.72rem', color: '#C4A054', fontFamily: 'var(--font-sans)' }}>
                    Add ₹{(499 - totalPrice).toLocaleString('en-IN')} more for free shipping
                  </p>
                )}
              </div>

              <div style={{ borderTop: '1px solid rgba(196,160,84,0.2)', paddingTop: '1rem', marginBottom: '1.5rem' }}>
                <div className="flex justify-between">
                  <span style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1rem', fontWeight: 500 }}>Total</span>
                  <span style={{
                    fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 600,
                    background: 'linear-gradient(135deg, #9B7D3A, #C4A054)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <Link href="/checkout" className="btn-gold w-full justify-center" style={{ display: 'flex' }}>
                Proceed to Checkout
              </Link>
              <button onClick={clearCart}
                className="w-full mt-3 py-2 text-xs cursor-pointer transition-colors duration-200"
                style={{ background: 'none', border: 'none', color: '#C0A090', fontFamily: 'var(--font-sans)',
                  letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#9B7D3A')}
                onMouseLeave={e => (e.currentTarget.style.color = '#C0A090')}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
