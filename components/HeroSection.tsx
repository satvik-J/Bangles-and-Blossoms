'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles } from 'lucide-react'
import { AnimatedText } from '@/components/ui/animated-shiny-text'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
})

export default function HeroSection() {
  return (
    <section
      className="gradient-hero relative overflow-hidden"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '7rem',
        paddingBottom: '2rem',
      }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -14, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: '6%', right: '4%',
            width: 420, height: 420,
            borderRadius: '60% 40% 70% 30% / 50% 60% 40% 70%',
            background: 'radial-gradient(circle, rgba(196,160,84,0.14), transparent 70%)',
            filter: 'blur(65px)',
          }}
        />
        <motion.div
          animate={{ x: [0, -16, 0], y: [0, 18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            position: 'absolute', bottom: '8%', left: '4%',
            width: 360, height: 360,
            borderRadius: '40% 60% 30% 70% / 70% 40% 60% 30%',
            background: 'radial-gradient(circle, rgba(196,132,122,0.1), transparent 70%)',
            filter: 'blur(55px)',
          }}
        />
        {/* Concentric gold rings */}
        {[800, 580, 380].map((size, i) => (
          <div key={i} style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: size, height: size, borderRadius: '50%',
            border: `1px solid rgba(196,160,84,${0.055 - i * 0.012})`,
            pointerEvents: 'none',
          }} />
        ))}
      </div>

      {/* ── Main centered content ── */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">

        {/* Eyebrow — Cinzel caps */}
        <motion.div {...fadeUp(0)} className="flex items-center justify-center gap-3 mb-4">
          <div style={{ height: '1px', width: 56, background: 'linear-gradient(to right, transparent, #C4A054)' }} />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.6rem',
            fontWeight: 400,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: '#C4A054',
          }}>
            Est. 2018 · New Collection
          </span>
          <div style={{ height: '1px', width: 56, background: 'linear-gradient(to left, transparent, #C4A054)' }} />
        </motion.div>

        {/* ── AnimatedText — gold shimmer brand name ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
        >
          <AnimatedText
            text="Bangles & Blossoms"
            gradientColors="linear-gradient(90deg, #6B4F1A, #C4A054, #F0E4C4, #DEC07A, #C4A054, #9B7D3A, #F0E4C4, #C4A054, #6B4F1A)"
            gradientAnimationDuration={4}
            hoverEffect
            className="py-0 mb-2"
            textClassName="font-display font-medium tracking-[0.08em] leading-[1.05] text-[1.9rem] sm:text-[2.6rem] md:text-[3.2rem] lg:text-[3.8rem] xl:text-[4.2rem]"
          />
        </motion.div>

        {/* Serif italic tagline */}
        <motion.p
          {...fadeUp(0.18)}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            fontStyle: 'italic',
            fontWeight: 300,
            color: '#7A5A4A',
            letterSpacing: '0.04em',
            marginBottom: '0.75rem',
            lineHeight: 1.5,
          }}
        >
          Where every bangle tells a story
        </motion.p>

        {/* Thin gold rule */}
        <motion.div
          {...fadeUp(0.24)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '0.75rem', margin: '1.25rem auto',
          }}
        >
          <div style={{ height: '1px', width: 64, background: 'linear-gradient(to right, transparent, #C4A054)' }} />
          <Sparkles size={12} strokeWidth={1.5} style={{ color: '#C4A054' }} />
          <div style={{ height: '1px', width: 64, background: 'linear-gradient(to left, transparent, #C4A054)' }} />
        </motion.div>

        {/* Body copy */}
        <motion.p
          {...fadeUp(0.3)}
          style={{
            fontFamily: 'var(--font-sans)',
            color: '#A88070',
            fontSize: 'clamp(0.875rem, 1.8vw, 1rem)',
            lineHeight: 1.9,
            fontWeight: 300,
            maxWidth: '540px',
            margin: '0 auto 2.75rem',
            letterSpacing: '0.01em',
          }}
        >
          Each piece in our collection is lovingly handcrafted — a celebration
          of Indian tradition, timeless grace, and artisanal excellence.
        </motion.p>

        {/* CTA row */}
        <motion.div
          {...fadeUp(0.38)}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/products" className="btn-gold" style={{ fontSize: '0.62rem' }}>
            <ShoppingBag size={13} strokeWidth={1.5} />
            Explore Collection
          </Link>
          <Link href="/products?category=Bridal" className="btn-outline-gold" style={{ fontSize: '0.62rem' }}>
            Bridal Edit
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.5)}
          className="flex items-center justify-center gap-12 mt-14 pt-10"
          style={{ borderTop: '1px solid rgba(196,160,84,0.18)' }}
        >
          {[
            { num: '500+', label: 'Designs' },
            { num: '10,000+', label: 'Happy Customers' },
            { num: '4.9 ★', label: 'Avg. Rating' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)',
                fontWeight: 500,
                background: 'linear-gradient(135deg, #9B7D3A, #DEC07A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
                letterSpacing: '0.04em',
              }}>
                {s.num}
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.55rem',
                color: '#A88070',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginTop: '0.4rem',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ zIndex: 20 }}
      >
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.52rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: '#C4A054',
        }}>
          Discover
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 30, background: 'linear-gradient(to bottom, #C4A054, transparent)' }}
        />
      </motion.div>
    </section>
  )
}
