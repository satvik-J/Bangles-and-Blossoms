import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const products = [
  {
    name: 'Rose Bloom Glass Bangle Set',
    description: 'A stunning set of 12 hand-blown glass bangles in soft rose and blush hues. Perfect for daily wear or festive occasions. Lightweight and comfortable.',
    price: 299,
    mrp: 499,
    imageUrl: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80',
    category: 'Glass',
    stock: 50,
  },
  {
    name: 'Meenakari Lac Bangle Set',
    description: 'Traditional Rajasthani lac bangles with intricate Meenakari enamel work in turquoise and gold. A timeless ethnic accessory for weddings and festivals.',
    price: 599,
    mrp: 899,
    imageUrl: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80',
    category: 'Lac',
    stock: 30,
  },
  {
    name: 'Gold Twist Metal Bangle',
    description: 'Elegantly twisted 18K gold-plated metal bangle. A sophisticated everyday accessory that pairs beautifully with both casual and formal outfits.',
    price: 799,
    mrp: 1199,
    imageUrl: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80',
    category: 'Metal',
    stock: 25,
  },
  {
    name: 'Kundan Bridal Bangle Set',
    description: 'Opulent Kundan-set bridal bangles adorned with CZ stones and pearls. This 8-piece set is a must-have for brides seeking regal elegance.',
    price: 2499,
    mrp: 3499,
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
    category: 'Bridal',
    stock: 15,
  },
  {
    name: 'Rainbow Glass Bangle Pack',
    description: 'A cheerful set of 24 vibrant glass bangles in every color of the rainbow. Ideal for gifting or mixing and matching to suit any outfit.',
    price: 249,
    mrp: 399,
    imageUrl: 'https://images.unsplash.com/photo-1573408301185-9519f94815c5?w=600&q=80',
    category: 'Glass',
    stock: 80,
  },
  {
    name: 'Silver Filigree Bangle',
    description: 'Delicately crafted 92.5 sterling silver bangle with traditional filigree work. Lightweight yet statement-worthy. Comes in a velvet gift box.',
    price: 1299,
    mrp: 1799,
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
    category: 'Metal',
    stock: 20,
  },
  {
    name: 'Kids Butterfly Bangle Set',
    description: 'Adorable set of 6 colourful resin bangles with butterfly charms. Safe, hypoallergenic, and perfect for little girls aged 3–10.',
    price: 199,
    mrp: 299,
    imageUrl: 'https://images.unsplash.com/photo-1621788925844-5dde6cd5be94?w=600&q=80',
    category: 'Kids',
    stock: 60,
  },
  {
    name: 'Boho Charm Stack Bangles',
    description: 'A bohemian-inspired set of 5 mixed-media bangles featuring beads, leather, and metal charms. Stack them all or wear individually.',
    price: 899,
    mrp: 1299,
    imageUrl: 'https://images.unsplash.com/photo-1544963521-7ad01c3c0cc4?w=600&q=80',
    category: 'Designer',
    stock: 35,
  },
]

async function main() {
  console.log('🌸 Seeding Bangles n Blossoms database...')
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: products.indexOf(product) + 1 },
      update: product,
      create: product,
    })
  }
  console.log(`✅ Seeded ${products.length} products!`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
