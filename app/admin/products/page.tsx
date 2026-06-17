import { redirect } from 'next/navigation'
import { verifyAdminToken } from '@/lib/auth'
import { prisma } from '@/lib/db'
import AdminNav from '../AdminNav'
import ProductsManager from './ProductsManager'

export default async function AdminProductsPage() {
  const isAdmin = await verifyAdminToken()
  if (!isAdmin) redirect('/admin/login')

  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-cream)' }}>
      <AdminNav />
      <main style={{ marginLeft: 220, flex: 1, padding: '2.5rem' }}>
        <div className="mb-6">
          <p className="section-label mb-1">Catalogue Management</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.8rem', fontWeight: 400 }}>
            Products
          </h1>
        </div>
        <ProductsManager initialProducts={products} />
      </main>
    </div>
  )
}
