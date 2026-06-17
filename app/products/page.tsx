import { prisma } from '@/lib/db'
import ProductsClient from './ProductsClient'

async function getProducts(category?: string) {
  try {
    return await prisma.product.findMany({
      where: {
        isActive: true,
        ...(category ? { category } : {}),
      },
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    return []
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>
}) {
  const params = await searchParams
  const products = await getProducts(params.category)

  const categories = ['Glass', 'Lac', 'Metal', 'Designer', 'Bridal', 'Kids']

  return (
    <ProductsClient
      initialProducts={products}
      categories={categories}
      activeCategory={params.category}
      searchQuery={params.search}
    />
  )
}
