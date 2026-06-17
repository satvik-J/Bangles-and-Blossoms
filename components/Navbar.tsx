'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const { totalItems } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Collections' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ zIndex: 100 }}>
      <div
        className="transition-all duration-400"
        style={{
          background: scrolled
            ? 'rgba(250, 245, 238, 0.96)'
            : 'rgba(250, 245, 238, 0.82)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: scrolled
            ? '1px solid rgba(196, 160, 84, 0.25)'
            : '1px solid transparent',
          boxShadow: scrolled
            ? '0 4px 28px rgba(155, 125, 58, 0.1)'
            : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none' }} className="flex items-center gap-3 group">
            {/* B&B Monogram */}
            {/* Logo image — replace by saving your file as: public/logo.png */}
            <div
              className="relative flex items-center justify-center overflow-hidden"
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
              }}
            >
              <Image
                src="/logo.png"
                alt="Bangles & Blossoms logo"
                fill
                sizes="46px"
                className="object-cover"
                priority
              />
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.92rem',
                fontWeight: 500,
                color: '#4A2E2E',
                letterSpacing: '0.1em',
                lineHeight: 1.1,
                textTransform: 'uppercase',
              }}>
                Bangles &amp; Blossoms
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.52rem',
                color: '#C4A054',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                lineHeight: 1,
                marginTop: '0.2rem',
              }}>
                Fine Handcrafted
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <Link key={l.href} href={l.href}
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#7A5050',
                  fontSize: '0.62rem',
                  fontWeight: 400,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  position: 'relative',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#C4A054')}
                onMouseLeave={e => (e.currentTarget.style.color = '#7A5050')}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Cart + Mobile */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative cursor-pointer flex items-center gap-1.5"
              style={{ textDecoration: 'none', color: '#4A2E2E' }}>
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-4.5 h-4.5 flex items-center justify-center text-white rounded-full"
                  style={{
                    width: 18, height: 18,
                    background: 'linear-gradient(135deg, #C4A054, #9B7D3A)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.6rem',
                    fontWeight: 600,
                  }}
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>

            <button
              className="md:hidden cursor-pointer"
              style={{ color: '#4A2E2E', background: 'none', border: 'none', padding: '0.25rem' }}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              background: 'rgba(250, 245, 238, 0.98)',
              borderBottom: '1px solid rgba(196, 160, 84, 0.2)',
              backdropFilter: 'blur(16px)',
            }}
            className="px-6 py-4 flex flex-col gap-4"
          >
            {links.map(l => (
              <Link key={l.href} href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: '#4A2E2E',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                {l.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
