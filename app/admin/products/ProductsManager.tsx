'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pencil, Trash2, X, Check, Upload, ImageIcon } from 'lucide-react'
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
  isActive: boolean
}

const EMPTY_FORM = {
  name: '', description: '', price: '', mrp: '',
  imageUrl: '', category: 'Glass', stock: '', isActive: true,
}

const CATEGORIES = ['Glass', 'Lac', 'Metal', 'Designer', 'Bridal', 'Kids']

export default function ProductsManager({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true); setError('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Upload failed')
      setForm(f => ({ ...f, imageUrl: data.url }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  function openAdd() { setEditing(null); setForm(EMPTY_FORM); setError(''); setShowForm(true) }
  function openEdit(p: Product) {
    setEditing(p)
    setForm({ name: p.name, description: p.description, price: String(p.price), mrp: String(p.mrp),
      imageUrl: p.imageUrl, category: p.category, stock: String(p.stock), isActive: p.isActive })
    setError('')
    setShowForm(true)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }))
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.price || !form.imageUrl) { setError('Name, price, and image URL are required'); return }
    setSaving(true); setError('')
    try {
      const body = {
        name: form.name, description: form.description,
        price: parseFloat(form.price), mrp: parseFloat(form.mrp || form.price),
        imageUrl: form.imageUrl, category: form.category,
        stock: parseInt(form.stock || '0'), isActive: form.isActive,
      }
      const res = await fetch(editing ? `/api/products/${editing.id}` : '/api/products', {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to save')
      if (editing) {
        setProducts(ps => ps.map(p => p.id === editing.id ? data : p))
      } else {
        setProducts(ps => [data, ...ps])
      }
      setShowForm(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this product? This cannot be undone.')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      setProducts(ps => ps.filter(p => p.id !== id))
    } catch {
      alert('Failed to delete product')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p style={{ color: '#9D5B7B', fontSize: '0.875rem' }}>
          {products.length} {products.length === 1 ? 'product' : 'products'}
        </p>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {products.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card overflow-hidden"
          >
            <div className="relative" style={{ height: '180px' }}>
              <Image src={safeImageSrc(p.imageUrl)} alt={p.name} fill className="object-cover" sizes="400px" />
              {!p.isActive && (
                <div className="absolute inset-0 flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.5)' }}>
                  <span style={{ color: 'white', fontFamily: 'var(--font-heading)', fontSize: '0.875rem' }}>
                    Inactive
                  </span>
                </div>
              )}
              <div className="absolute top-2 left-2">
                <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(255,255,255,0.9)', color: '#DB2777', fontFamily: 'var(--font-heading)' }}>
                  {p.category}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 style={{ fontFamily: 'var(--font-heading)', color: '#831843', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                {p.name}
              </h3>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-baseline gap-2">
                  <span style={{ fontFamily: 'var(--font-heading)', color: '#DB2777', fontWeight: 700 }}>
                    ₹{p.price.toLocaleString('en-IN')}
                  </span>
                  {p.mrp > p.price && (
                    <span style={{ fontSize: '0.78rem', color: '#9D5B7B', textDecoration: 'line-through' }}>
                      ₹{p.mrp.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                <span style={{ fontSize: '0.78rem', color: p.stock > 0 ? '#16A34A' : '#DC2626' }}>
                  Stock: {p.stock}
                </span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(p)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full cursor-pointer transition-all duration-200"
                  style={{ background: '#FDF2F8', border: '1.5px solid #FBCFE8', color: '#831843',
                    fontFamily: 'var(--font-heading)', fontSize: '0.8rem' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#DB2777'; e.currentTarget.style.color = 'white' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#FDF2F8'; e.currentTarget.style.color = '#831843' }}
                >
                  <Pencil size={13} /> Edit
                </button>
                <button onClick={() => handleDelete(p.id)}
                  disabled={deleting === p.id}
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
                  style={{ background: '#FEF2F2', border: '1.5px solid #FECACA', color: '#DC2626' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#DC2626'; e.currentTarget.style.color = 'white' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.color = '#DC2626' }}
                  aria-label="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="glass-card p-12 text-center">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🪬</div>
          <p style={{ fontFamily: 'var(--font-heading)', color: '#831843', fontSize: '1.1rem' }}>No products yet</p>
          <p style={{ color: '#9D5B7B', fontSize: '0.875rem', marginTop: '0.25rem', marginBottom: '1.5rem' }}>
            Add your first bangle to get started
          </p>
          <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Add First Product</button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
              zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-lg max-h-screen overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-5">
                <h2 style={{ fontFamily: 'var(--font-heading)', color: '#831843', fontSize: '1.2rem' }}>
                  {editing ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={() => setShowForm(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ background: '#FDF2F8', border: 'none', color: '#9D5B7B' }}>
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSave} className="flex flex-col gap-4">
                {/* ── Product Image: upload or paste URL ── */}
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.78rem',
                    color: '#831843', marginBottom: '0.35rem' }}>Product Image *</label>

                  <div className="flex gap-3 items-start">
                    {/* Preview */}
                    <div style={{
                      width: 88, height: 88, borderRadius: '0.75rem', overflow: 'hidden', flexShrink: 0,
                      border: '1.5px solid #FBCFE8', background: '#FDF2F8',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
                    }}>
                      {form.imageUrl ? (
                        <Image src={safeImageSrc(form.imageUrl)} alt="Preview" fill className="object-cover" sizes="88px" />
                      ) : (
                        <ImageIcon size={22} style={{ color: '#C4A054' }} />
                      )}
                    </div>

                    <div className="flex-1">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleUpload}
                        style={{ display: 'none' }}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl cursor-pointer transition-all duration-200"
                        style={{
                          background: 'linear-gradient(135deg, #FAF5EE, #F0E4C4)',
                          border: '1.5px solid rgba(196,160,84,0.4)', color: '#9B7D3A',
                          fontFamily: 'var(--font-heading)', fontSize: '0.8rem',
                          opacity: uploading ? 0.7 : 1,
                        }}
                      >
                        <Upload size={14} />
                        {uploading ? 'Uploading...' : 'Upload from Computer'}
                      </button>
                      <p style={{ fontSize: '0.68rem', color: '#9D5B7B', margin: '0.4rem 0 0.3rem', textAlign: 'center' }}>
                        — or paste an image link —
                      </p>
                      <input
                        type="text"
                        name="imageUrl"
                        value={form.imageUrl}
                        onChange={handleChange}
                        placeholder="https://... or /products/photo.jpg"
                        className="w-full px-3 py-2 rounded-xl"
                        style={{ border: '1.5px solid #FBCFE8', fontFamily: 'var(--font-body)',
                          fontSize: '0.8rem', color: '#4A1942', outline: 'none', background: 'rgba(255,255,255,0.9)' }}
                        onFocus={e => (e.target.style.borderColor = '#DB2777')}
                        onBlur={e => (e.target.style.borderColor = '#FBCFE8')}
                      />
                    </div>
                  </div>
                </div>

                {[
                  { name: 'name', label: 'Product Name *', type: 'text', placeholder: 'e.g. Rose Gold Glass Bangle Set' },
                  { name: 'price', label: 'Selling Price (₹) *', type: 'number', placeholder: '299' },
                  { name: 'mrp', label: 'MRP (₹)', type: 'number', placeholder: '499' },
                  { name: 'stock', label: 'Stock Quantity', type: 'number', placeholder: '50' },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.78rem',
                      color: '#831843', marginBottom: '0.35rem' }}>{f.label}</label>
                    <input type={f.type} name={f.name} value={(form as Record<string, string | boolean>)[f.name] as string}
                      onChange={handleChange} placeholder={f.placeholder}
                      className="w-full px-4 py-2.5 rounded-xl"
                      style={{ border: '1.5px solid #FBCFE8', fontFamily: 'var(--font-body)',
                        fontSize: '0.875rem', color: '#4A1942', outline: 'none', background: 'rgba(255,255,255,0.9)' }}
                      onFocus={e => (e.target.style.borderColor = '#DB2777')}
                      onBlur={e => (e.target.style.borderColor = '#FBCFE8')}
                    />
                  </div>
                ))}

                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.78rem',
                    color: '#831843', marginBottom: '0.35rem' }}>Category</label>
                  <select name="category" value={form.category} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl"
                    style={{ border: '1.5px solid #FBCFE8', fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem', color: '#4A1942', outline: 'none', background: 'rgba(255,255,255,0.9)' }}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.78rem',
                    color: '#831843', marginBottom: '0.35rem' }}>Description</label>
                  <textarea name="description" value={form.description} onChange={handleChange}
                    placeholder="Describe this bangle..."
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl resize-none"
                    style={{ border: '1.5px solid #FBCFE8', fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem', color: '#4A1942', outline: 'none', background: 'rgba(255,255,255,0.9)' }}
                    onFocus={e => (e.target.style.borderColor = '#DB2777')}
                    onBlur={e => (e.target.style.borderColor = '#FBCFE8')}
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="isActive" checked={form.isActive}
                    onChange={handleChange}
                    style={{ accentColor: '#DB2777', width: 16, height: 16 }} />
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', color: '#831843' }}>
                    Active (visible on store)
                  </span>
                </label>

                {error && (
                  <p className="text-sm rounded-lg p-2.5"
                    style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626' }}>
                    {error}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center"
                    style={{ opacity: saving ? 0.7 : 1 }}>
                    <Check size={15} /> {saving ? 'Saving...' : editing ? 'Update Product' : 'Add Product'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-outline">
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
