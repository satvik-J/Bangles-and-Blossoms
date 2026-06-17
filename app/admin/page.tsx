import { redirect } from 'next/navigation'
import { verifyAdminToken } from '@/lib/auth'
import { prisma } from '@/lib/db'
import AdminNav from './AdminNav'
import OrdersTable from './OrdersTable'

export default async function AdminDashboard() {
  const isAdmin = await verifyAdminToken()
  if (!isAdmin) redirect('/admin/login')

  const [orders, totalRevenue, totalOrders, pendingOrders] = await Promise.all([
    prisma.order.findMany({
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.order.aggregate({ where: { paymentStatus: 'PAID' }, _sum: { total: true } }),
    prisma.order.count(),
    prisma.order.count({ where: { orderStatus: 'PROCESSING' } }),
  ])

  const stats = [
    { label: 'Total Orders', value: totalOrders, color: '#C4A054' },
    { label: 'Revenue (Paid)', value: `₹${(totalRevenue._sum.total || 0).toLocaleString('en-IN')}`, color: '#9B7D3A' },
    { label: 'Processing', value: pendingOrders, color: '#7A5050' },
    { label: 'Delivered', value: orders.filter(o => o.orderStatus === 'DELIVERED').length, color: '#5A8A4A' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-cream)' }}>
      <AdminNav />
      <main style={{ marginLeft: 220, flex: 1, padding: '2.5rem' }}>
        <div className="mb-8">
          <p className="section-label mb-1">Overview</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: '#4A2E2E', fontSize: '1.8rem', fontWeight: 400 }}>
            Orders Dashboard
          </h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <div key={i} className="glass-card p-5" style={{ background: 'rgba(255,252,247,0.9)' }}>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', color: '#A88070',
                letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                {s.label}
              </p>
              <p style={{
                fontFamily: 'var(--font-serif)', fontSize: '1.7rem', fontWeight: 500, color: s.color,
              }}>
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <OrdersTable orders={orders} />
      </main>
    </div>
  )
}
