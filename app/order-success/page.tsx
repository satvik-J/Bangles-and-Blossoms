'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, ShoppingBag, Package } from 'lucide-react'
import { Suspense } from 'react'

function SuccessContent() {
  const params = useSearchParams()
  const orderId = params.get('orderId')

  return (
    <div style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="glass-card text-center px-8 py-12 max-w-md w-full"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: 'linear-gradient(135deg, #DB2777, #F472B6)' }}
        >
          <CheckCircle size={40} color="white" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ fontFamily: 'var(--font-heading)', color: '#831843', fontSize: '1.8rem', marginBottom: '0.75rem' }}
        >
          Order Placed!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ color: '#9D5B7B', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1rem' }}
        >
          Thank you for your order! We&apos;re preparing your beautiful bangles and will dispatch them soon.
        </motion.p>

        {orderId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="rounded-xl p-3 mb-6"
            style={{ background: 'rgba(219,39,119,0.06)', border: '1px solid rgba(219,39,119,0.15)' }}
          >
            <p style={{ fontSize: '0.78rem', color: '#9D5B7B', marginBottom: '0.25rem' }}>Order ID</p>
            <p style={{ fontFamily: 'var(--font-heading)', color: '#DB2777', fontSize: '0.9rem', fontWeight: 700,
              wordBreak: 'break-all' }}>{orderId}</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col gap-3"
        >
          <div className="flex items-center gap-3 p-3 rounded-xl text-left"
            style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid #FBCFE8' }}>
            <Package size={18} style={{ color: '#DB2777', flexShrink: 0 }} />
            <p style={{ fontSize: '0.82rem', color: '#6B3A5E' }}>
              You&apos;ll receive an order confirmation email shortly with tracking details.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 mt-6"
        >
          <Link href="/products" className="btn-primary flex-1 justify-center" style={{ display: 'flex' }}>
            <ShoppingBag size={16} />
            Continue Shopping
          </Link>
          <Link href="/" className="btn-outline flex-1 justify-center" style={{ display: 'flex' }}>
            Go Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  )
}
