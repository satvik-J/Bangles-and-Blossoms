'use client'

import { useState, useMemo } from 'react'
import ProductCard from '@/components/ProductCard'
import { Search, SlidersHorizontal } from 'lucide-react'
import { motion } from 'framer-motion'

interface Product {
  id: number
  name: string
  price: number
  mrp: number
  imageUrl: string
  category: string
  description: string
  stock: number
  isActive: boolean
}

interface Props {
  initialProducts: Product[]
  categories: string[]
  activeCategory?: string
  searchQuery?: string
}

export default function ProductsClient({ initialProducts, activeCategory, searchQuery }: Props) {
  const [search, setSearch] = useState(searchQuery || '')
  const [sortBy, setSortBy] = useState('newest')
  const selectedCat = activeCategory || ''

  const filtered = useMemo(() => {
    let list = initialProducts
    if (selectedCat) list = list.filter(p => p.category === selectedCat)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    }
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    return list
  }, [initialProducts, selectedCat, search, sortBy])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)', paddingBottom: '5rem' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(150deg, #FAF5EE 0%, #F2E8D8 50%, #F5EDE0 100%)',
        padding: '5rem 1.5rem 3.5rem',
        textAlign: 'center',
      }}>
        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-label mb-3"
          >
            Our Curated Selection
          </motion.p>
          <div className="divider-gold mb-3">
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: '#C4A054' }}>✦</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 5.5vw, 3.2rem)',
              fontWeight: 400,
              color: '#4A2E2E',
              marginBottom: '2rem',
            }}
          >
            The Collection
          </motion.h1>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-md mx-auto relative"
          >
            <Search size={16} strokeWidth={1.5}
              style={{ position: 'absolute', left: '1.1rem', top: '50%', transform: 'translateY(-50%)', color: '#C4A054' }} />
            <input
              type="text"
              placeholder="Search the collection..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-full"
              style={{
                border: '1px solid rgba(196,160,84,0.3)',
                background: 'rgba(255,252,247,0.9)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: '#4A2E2E',
                outline: 'none',
                boxShadow: '0 4px 20px rgba(155,125,58,0.08)',
              }}
              onFocus={e => (e.target.style.borderColor = 'rgba(196,160,84,0.6)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(196,160,84,0.3)')}
            />
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-6">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-end gap-4 mb-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} style={{ color: '#C4A054' }} strokeWidth={1.5} />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                color: '#7A5050',
                border: '1px solid rgba(196,160,84,0.3)',
                borderRadius: '2rem',
                padding: '0.4rem 1rem',
                background: 'rgba(255,252,247,0.9)',
                cursor: 'pointer',
                outline: 'none',
                letterSpacing: '0.05em',
              }}
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <p style={{ color: '#C4A054', fontSize: '0.75rem', letterSpacing: '0.1em',
          textTransform: 'uppercase', marginBottom: '1.5rem', fontFamily: 'var(--font-sans)' }}>
          {filtered.length} {filtered.length === 1 ? 'Piece' : 'Pieces'}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="glass-card inline-block px-10 py-10">
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: '#C4A054',
                marginBottom: '0.75rem', opacity: 0.4 }}>✦</div>
              <p style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.2rem' }}>
                No pieces found
              </p>
              <p style={{ color: '#A88070', fontSize: '0.85rem', marginTop: '0.4rem' }}>
                Try a different search or category
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
