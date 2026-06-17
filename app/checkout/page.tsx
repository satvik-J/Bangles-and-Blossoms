'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, CreditCard, Truck, Lock } from 'lucide-react'
import { safeImageSrc } from '@/lib/utils'

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open(): void }
  }
}

interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  name: string
  description: string
  order_id: string
  handler: (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => void
  prefill: { name: string; email: string; contact: string }
  theme: { color: string }
  modal: { ondismiss: () => void }
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.7rem 1rem',
  borderRadius: '0.75rem',
  border: '1px solid rgba(196,160,84,0.3)',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.875rem',
  color: '#4A2E2E',
  outline: 'none',
  background: 'rgba(255,252,247,0.9)',
  transition: 'border-color 0.2s',
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.68rem',
  color: '#9B7D3A',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  marginBottom: '0.35rem',
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'ONLINE'>('ONLINE')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    customerName: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
  })

  const shipping = totalPrice >= 499 ? 0 : 60
  const total = totalPrice + shipping

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function validate() {
    const required = ['customerName', 'email', 'phone', 'address', 'city', 'state', 'pincode'] as const
    for (const k of required) {
      if (!form[k].trim()) return `Please fill in ${k.replace(/([A-Z])/g, ' $1').toLowerCase()}`
    }
    if (!/^\d{10}$/.test(form.phone)) return 'Please enter a valid 10-digit phone number'
    if (!/^\d{6}$/.test(form.pincode)) return 'Please enter a valid 6-digit pincode'
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Please enter a valid email address'
    return null
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const err = validate()
    if (err) { setError(err); return }
    setError('')
    setLoading(true)

    const orderData = {
      ...form, total, paymentMethod,
      items: items.map(i => ({ productId: i.id, quantity: i.quantity, price: i.price })),
    }

    try {
      if (paymentMethod === 'COD') {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...orderData, paymentStatus: 'PENDING' }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to place order')
        clearCart()
        router.push(`/order-success?orderId=${data.id}`)
      } else {
        const rzpRes = await fetch('/api/payment/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: total }),
        })
        const rzpData = await rzpRes.json()
        if (!rzpRes.ok) throw new Error(rzpData.error || 'Failed to initiate payment')

        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        document.head.appendChild(script)
        script.onload = () => {
          const rzp = new window.Razorpay({
            key: rzpData.key,
            amount: rzpData.amount,
            currency: 'INR',
            name: 'Bangles & Blossoms',
            description: 'Bangle Order',
            order_id: rzpData.orderId,
            handler: async (response) => {
              const verifyRes = await fetch('/api/payment/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...orderData, ...response, razorpayOrderId: rzpData.orderId }),
              })
              const verifyData = await verifyRes.json()
              if (verifyRes.ok) {
                clearCart()
                router.push(`/order-success?orderId=${verifyData.id}`)
              } else {
                setError('Payment verification failed. Please contact support.')
              }
            },
            prefill: { name: form.customerName, email: form.email, contact: form.phone },
            theme: { color: '#C4A054' },
            modal: { ondismiss: () => setLoading(false) },
          })
          rzp.open()
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--color-cream)', padding: '2rem' }}>
        <div className="glass-card text-center px-8 py-10">
          <p style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.3rem',
            fontWeight: 400, marginBottom: '1rem' }}>
            Your cart is empty
          </p>
          <Link href="/products" className="btn-gold">Shop Now</Link>
        </div>
      </div>
    )
  }

  const indianStates = ['Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat',
    'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra',
    'Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
    'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)', paddingBottom: '5rem', paddingTop: '5.5rem' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Centered back link */}
        <div className="flex justify-center mb-6">
          <Link href="/cart" className="inline-flex items-center gap-2"
            style={{ color: '#A88070', fontFamily: 'var(--font-sans)', fontSize: '0.72rem',
              letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
            <ArrowLeft size={14} strokeWidth={1.5} /> Back to Cart
          </Link>
        </div>

        {/* Centered heading */}
        <div className="text-center mb-8">
          <p className="section-label mb-2">Secure Checkout</p>
          <div className="divider-gold mb-3">
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: '#C4A054' }}>✦</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E',
            fontSize: 'clamp(1.8rem, 4.5vw, 2.6rem)', fontWeight: 400 }}>
            Complete Your Order
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left: Form */}
            <div className="lg:col-span-2 flex flex-col gap-5">

              {/* Delivery Details */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6" style={{ background: 'rgba(255,252,247,0.92)' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.1rem',
                  fontWeight: 500, marginBottom: '1.25rem',
                  display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Truck size={17} strokeWidth={1.5} style={{ color: '#C4A054' }} />
                  Delivery Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'customerName', label: 'Full Name *', type: 'text', placeholder: 'Your full name', colSpan: 2 },
                    { name: 'email', label: 'Email *', type: 'email', placeholder: 'you@example.com' },
                    { name: 'phone', label: 'Phone *', type: 'tel', placeholder: '10-digit mobile number' },
                    { name: 'address', label: 'Address *', type: 'text', placeholder: 'House no, Street, Area', colSpan: 2 },
                    { name: 'city', label: 'City *', type: 'text', placeholder: 'City' },
                    { name: 'pincode', label: 'Pincode *', type: 'text', placeholder: '6-digit pincode' },
                  ].map(f => (
                    <div key={f.name} style={{ gridColumn: f.colSpan === 2 ? 'span 2' : 'span 1' }}>
                      <label style={labelStyle}>{f.label}</label>
                      <input type={f.type} name={f.name}
                        value={(form as Record<string, string>)[f.name]}
                        onChange={handleChange} placeholder={f.placeholder}
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = 'rgba(196,160,84,0.65)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(196,160,84,0.3)')}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={labelStyle}>State *</label>
                    <select name="state" value={form.state} onChange={handleChange}
                      style={{ ...inputStyle, cursor: 'pointer' }}>
                      <option value="">Select State</option>
                      {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }} className="glass-card p-6"
                style={{ background: 'rgba(255,252,247,0.92)' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.1rem',
                  fontWeight: 500, marginBottom: '1.25rem',
                  display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CreditCard size={17} strokeWidth={1.5} style={{ color: '#C4A054' }} />
                  Payment Method
                </h2>
                <div className="flex flex-col sm:flex-row gap-3">
                  {[
                    { value: 'ONLINE', label: 'Pay Online', sub: 'UPI · Cards · Net Banking', icon: '💳' },
                    { value: 'COD', label: 'Cash on Delivery', sub: 'Pay when delivered', icon: '🏠' },
                  ].map(opt => (
                    <button key={opt.value} type="button"
                      onClick={() => setPaymentMethod(opt.value as 'COD' | 'ONLINE')}
                      className="flex-1 flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200"
                      style={{
                        border: '1.5px solid ' + (paymentMethod === opt.value ? '#C4A054' : 'rgba(196,160,84,0.2)'),
                        background: paymentMethod === opt.value ? 'rgba(196,160,84,0.08)' : 'rgba(255,252,247,0.7)',
                      }}
                    >
                      <span style={{ fontSize: '1.4rem' }}>{opt.icon}</span>
                      <div className="text-left">
                        <div style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E',
                          fontSize: '0.9rem', fontWeight: 500 }}>{opt.label}</div>
                        <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: '#A88070' }}>
                          {opt.sub}
                        </div>
                      </div>
                      {paymentMethod === opt.value && (
                        <div className="ml-auto w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ background: 'linear-gradient(135deg, #C4A054, #9B7D3A)', flexShrink: 0 }}>
                          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                            <path d="M1 3.5L3 5.5L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>

              {error && (
                <div className="rounded-xl p-3 text-sm"
                  style={{ background: 'rgba(196,160,84,0.08)', border: '1px solid rgba(196,160,84,0.25)',
                    color: '#7A5050', fontFamily: 'var(--font-sans)' }}>
                  {error}
                </div>
              )}
            </div>

            {/* Right: Order Summary */}
            <div>
              <div className="glass-card p-5 sticky top-24" style={{ background: 'rgba(255,252,247,0.95)' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.05rem',
                  fontWeight: 500, marginBottom: '0.75rem' }}>
                  Order Summary
                </h2>
                <div style={{ height: '1px', background: 'linear-gradient(to right, #C4A054, transparent)',
                  marginBottom: '1rem', opacity: 0.4 }} />

                <div className="flex flex-col gap-2.5 mb-4">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-2">
                      <div className="relative flex-shrink-0"
                        style={{ width: 42, height: 42, borderRadius: '0.5rem', overflow: 'hidden',
                          border: '1px solid rgba(196,160,84,0.15)' }}>
                        <Image src={safeImageSrc(item.imageUrl)} alt={item.name} fill className="object-cover" sizes="42px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.8rem', color: '#4A2E2E',
                          fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {item.name}
                        </p>
                        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.65rem', color: '#A88070' }}>
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span style={{ fontFamily: 'var(--font-serif)', color: '#9B7D3A',
                        fontSize: '0.82rem', fontWeight: 600, flexShrink: 0 }}>
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid rgba(196,160,84,0.2)', paddingTop: '0.75rem',
                  marginBottom: '1.25rem' }} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#A88070', fontFamily: 'var(--font-sans)' }}>Subtotal</span>
                    <span style={{ color: '#4A2E2E', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#A88070', fontFamily: 'var(--font-sans)' }}>Shipping</span>
                    <span style={{ color: shipping === 0 ? '#5A8A4A' : '#4A2E2E',
                      fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                      {shipping === 0 ? 'FREE' : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1rem', fontWeight: 600 }}>
                      Total
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 700,
                      background: 'linear-gradient(135deg, #9B7D3A, #C4A054)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}>
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="btn-gold w-full justify-center"
                  style={{ display: 'flex', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Processing...' : paymentMethod === 'COD' ? 'Place Order' : 'Pay Now'}
                </button>

                <div className="flex items-center justify-center gap-1.5 mt-3"
                  style={{ color: '#C4A054', fontSize: '0.65rem', fontFamily: 'var(--font-sans)', letterSpacing: '0.08em' }}>
                  <Lock size={10} strokeWidth={1.5} />
                  <span>256-bit SSL secured</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
