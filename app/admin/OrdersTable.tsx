'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface OrderItem {
  id: number
  quantity: number
  price: number
  product: { name: string; imageUrl: string }
}

interface Order {
  id: string
  customerName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  total: number
  paymentMethod: string
  paymentStatus: string
  orderStatus: string
  createdAt: Date | string
  items: OrderItem[]
}

const STATUS_COLORS: Record<string, string> = {
  PROCESSING: '#F59E0B',
  SHIPPED: '#3B82F6',
  DELIVERED: '#16A34A',
  CANCELLED: '#DC2626',
}

const PAYMENT_COLORS: Record<string, string> = {
  PENDING: '#F59E0B',
  PAID: '#16A34A',
  FAILED: '#DC2626',
}

export default function OrdersTable({ orders }: { orders: Order[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)

  async function updateStatus(orderId: string, field: 'orderStatus' | 'paymentStatus', value: string) {
    setUpdating(orderId)
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: value }),
      })
      window.location.reload()
    } catch {
      alert('Failed to update status')
    } finally {
      setUpdating(null)
    }
  }

  if (orders.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
        <p style={{ fontFamily: 'var(--font-heading)', color: '#831843', fontSize: '1.1rem' }}>
          No orders yet
        </p>
        <p style={{ color: '#9D5B7B', fontSize: '0.875rem', marginTop: '0.25rem' }}>
          Orders will appear here once customers start buying
        </p>
      </div>
    )
  }

  return (
    <div className="glass-card overflow-hidden">
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'rgba(219,39,119,0.06)', borderBottom: '1px solid #FBCFE8' }}>
              {['Order ID', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Actions'].map(h => (
                <th key={h} style={{ padding: '0.875rem 1rem', textAlign: 'left', fontFamily: 'var(--font-heading)',
                  fontSize: '0.78rem', color: '#831843', textTransform: 'uppercase', letterSpacing: '0.05em',
                  whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <>
                <tr key={order.id}
                  style={{ borderBottom: '1px solid #FBCFE8', cursor: 'pointer',
                    background: i % 2 === 0 ? 'white' : 'rgba(253,242,248,0.5)',
                    transition: 'background 0.15s' }}
                  onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(219,39,119,0.04)')}
                  onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'white' : 'rgba(253,242,248,0.5)')}
                >
                  <td style={{ padding: '0.875rem 1rem', fontFamily: 'var(--font-heading)', fontSize: '0.78rem', color: '#DB2777' }}>
                    #{order.id.slice(-8).toUpperCase()}
                  </td>
                  <td style={{ padding: '0.875rem 1rem', minWidth: '150px' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', color: '#831843' }}>
                      {order.customerName}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#9D5B7B' }}>{order.phone}</div>
                  </td>
                  <td style={{ padding: '0.875rem 1rem', fontSize: '0.82rem', color: '#6B3A5E' }}>
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                  </td>
                  <td style={{ padding: '0.875rem 1rem', fontFamily: 'var(--font-heading)', fontSize: '0.9rem', color: '#DB2777', fontWeight: 700 }}>
                    ₹{order.total.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: PAYMENT_COLORS[order.paymentStatus] + '20',
                        color: PAYMENT_COLORS[order.paymentStatus],
                        fontFamily: 'var(--font-heading)',
                      }}>
                      {order.paymentMethod === 'COD' ? 'COD' : order.paymentStatus}
                    </span>
                  </td>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: STATUS_COLORS[order.orderStatus] + '20',
                        color: STATUS_COLORS[order.orderStatus],
                        fontFamily: 'var(--font-heading)',
                      }}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td style={{ padding: '0.875rem 1rem', fontSize: '0.78rem', color: '#9D5B7B', whiteSpace: 'nowrap' }}>
                    {new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td style={{ padding: '0.875rem 1rem' }} onClick={e => e.stopPropagation()}>
                    <select
                      value={order.orderStatus}
                      onChange={e => updateStatus(order.id, 'orderStatus', e.target.value)}
                      disabled={updating === order.id}
                      style={{
                        border: '1px solid #FBCFE8', borderRadius: '0.5rem',
                        padding: '0.3rem 0.6rem', fontSize: '0.78rem',
                        fontFamily: 'var(--font-body)', color: '#831843', cursor: 'pointer',
                        background: 'white', outline: 'none',
                      }}
                    >
                      <option value="PROCESSING">Processing</option>
                      <option value="SHIPPED">Shipped</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </td>
                </tr>
                {expandedId === order.id && (
                  <tr key={`${order.id}-detail`}>
                    <td colSpan={8} style={{ padding: '0', background: 'rgba(253,242,248,0.8)' }}>
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ padding: '1.25rem 1rem', borderBottom: '2px solid #FBCFE8' }}
                      >
                        <div className="grid md:grid-cols-3 gap-6">
                          <div>
                            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', color: '#DB2777',
                              textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                              Delivery Address
                            </p>
                            <p style={{ fontSize: '0.85rem', color: '#4A1942', lineHeight: 1.6 }}>
                              {order.address}<br />{order.city}, {order.state} — {order.pincode}
                            </p>
                            <p style={{ fontSize: '0.82rem', color: '#9D5B7B', marginTop: '0.4rem' }}>{order.email}</p>
                          </div>
                          <div>
                            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', color: '#DB2777',
                              textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                              Order Items
                            </p>
                            {order.items.map(item => (
                              <div key={item.id} className="flex justify-between text-sm" style={{ marginBottom: '0.3rem' }}>
                                <span style={{ color: '#4A1942' }}>{item.product.name} × {item.quantity}</span>
                                <span style={{ color: '#DB2777', fontWeight: 600 }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                              </div>
                            ))}
                          </div>
                          <div>
                            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', color: '#DB2777',
                              textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                              Payment
                            </p>
                            <p style={{ fontSize: '0.85rem', color: '#4A1942' }}>Method: {order.paymentMethod}</p>
                            <p style={{ fontSize: '0.85rem', color: '#4A1942' }}>Status: {order.paymentStatus}</p>
                            <p style={{ fontSize: '1rem', color: '#DB2777', fontWeight: 700, marginTop: '0.5rem',
                              fontFamily: 'var(--font-heading)' }}>
                              Total: ₹{order.total.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
