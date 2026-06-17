'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) router.push('/admin')
      else setError(data.error || 'Invalid credentials')
    } catch {
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem',
    border: '1px solid rgba(196,160,84,0.3)',
    fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#4A2E2E',
    outline: 'none', background: 'rgba(255,252,247,0.9)',
    transition: 'border-color 0.2s',
  } as React.CSSProperties

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(150deg, #FAF5EE, #F2E8D8, #F5EDE0)',
      padding: '2rem',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 w-full max-w-sm"
        style={{ background: 'rgba(255,252,247,0.92)' }}
      >
        <div className="text-center mb-8">
          {/* Gold monogram */}
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4"
            style={{
              border: '1.5px solid rgba(196,160,84,0.4)',
              background: 'linear-gradient(135deg, #FAF5EE, #F2E8D8)',
              boxShadow: '0 4px 18px rgba(155,125,58,0.15)',
            }}>
            <Lock size={20} strokeWidth={1.5} style={{ color: '#C4A054' }} />
          </div>

          <h1 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.6rem', fontWeight: 400 }}>
            Admin Access
          </h1>
          <div className="divider-gold my-2">
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.75rem', color: '#C4A054' }}>✦</span>
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', color: '#A88070', fontSize: '0.78rem',
            letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Bangles &amp; Blossoms
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.72rem',
              color: '#9B7D3A', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              Username
            </label>
            <input
              type="text"
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              placeholder="admin"
              style={inputStyle}
              onFocus={e => (e.target.style.borderColor = 'rgba(196,160,84,0.6)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(196,160,84,0.3)')}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.72rem',
              color: '#9B7D3A', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              Password
            </label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                style={{ ...inputStyle, paddingRight: '2.5rem' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(196,160,84,0.6)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(196,160,84,0.3)')}
              />
              <button type="button" onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                style={{ background: 'none', border: 'none', color: '#C4A054' }}>
                {showPw ? <EyeOff size={15} strokeWidth={1.5} /> : <Eye size={15} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm rounded-xl p-2.5"
              style={{ background: 'rgba(196,160,84,0.08)', border: '1px solid rgba(196,160,84,0.2)',
                color: '#7A5050', fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-gold w-full justify-center"
            style={{ marginTop: '0.5rem', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}
