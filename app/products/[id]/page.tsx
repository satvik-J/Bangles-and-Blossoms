import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import ProductDetailClient from './ProductDetailClient'

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await prisma.product.findUnique({ where: { id: parseInt(id) } })

  if (!product || !product.isActive) notFound()

  const related = await prisma.product.findMany({
    where: { category: product.category, isActive: true, NOT: { id: product.id } },
    take: 4,
  })

  return <ProductDetailClient product={product} related={related} />
}
