'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Package, LogOut } from 'lucide-react'

export default function AdminNav() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const links = [
    { href: '/admin', label: 'Orders', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Package },
  ]

  return (
    <aside style={{
      width: 220,
      background: 'linear-gradient(180deg, #2E1A1A, #3D2020)',
      minHeight: '100vh',
      position: 'fixed',
      top: 0, left: 0,
      display: 'flex',
      flexDirection: 'column',
      zIndex: 50,
    }}>
      {/* Top gold border */}
      <div style={{ height: '2px', background: 'linear-gradient(to right, transparent, #C4A054, #DEC07A, #C4A054, transparent)' }} />

      <div className="px-5 py-6 mb-2">
        <div style={{
          fontFamily: 'var(--font-serif)',
          color: 'white',
          fontSize: '1.05rem',
          fontWeight: 400,
          letterSpacing: '0.02em',
        }}>
          Bangles &amp; Blossoms
        </div>
        <div style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6rem',
          color: '#C4A054',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          marginTop: '0.2rem',
        }}>
          Admin Panel
        </div>
      </div>

      {/* Gold divider */}
      <div style={{ margin: '0 1.25rem 1rem', height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(196,160,84,0.5), transparent)' }} />

      <nav className="flex flex-col gap-1 flex-1 px-3">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.65rem 0.9rem', borderRadius: '0.75rem',
                background: active ? 'rgba(196,160,84,0.18)' : 'transparent',
                color: active ? '#DEC07A' : 'rgba(255,255,255,0.55)',
                fontFamily: 'var(--font-sans)', fontSize: '0.82rem',
                letterSpacing: '0.06em',
                textDecoration: 'none', transition: 'all 0.2s',
                border: active ? '1px solid rgba(196,160,84,0.25)' : '1px solid transparent',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(196,160,84,0.08)' }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
            >
              <Icon size={16} strokeWidth={1.5} />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-3 pb-6">
        <div style={{ margin: '0 0 1rem', height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(196,160,84,0.3), transparent)' }} />
        <button onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200"
          style={{
            background: 'transparent',
            border: '1px solid rgba(196,160,84,0.15)',
            color: 'rgba(255,255,255,0.45)',
            fontFamily: 'var(--font-sans)', fontSize: '0.78rem',
            letterSpacing: '0.08em', cursor: 'pointer',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(196,160,84,0.1)'; e.currentTarget.style.color = '#DEC07A' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}
        >
          <LogOut size={14} strokeWidth={1.5} /> Sign Out
        </button>
      </div>
    </aside>
  )
}
