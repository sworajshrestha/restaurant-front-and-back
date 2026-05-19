import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const settings = [
    { key: 'heroTitle', value: 'The Noodle Shop' },
    { key: 'heroSubtitle', value: 'Authentic handmade noodles.' },
    { key: 'heroImage', value: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80' },
    { key: 'aboutTitle', value: 'Our Story' },
    { key: 'aboutContent', value: 'We have been serving the best handmade noodles in town since 1999. Our secret is in the broth, simmered for 24 hours.' },
    { key: 'aboutImage', value: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80' },
    { key: 'contactAddress', value: '123 Noodle St, Foodville, FV 12345' },
    { key: 'contactPhone', value: '(555) 123-4567' },
    { key: 'contactEmail', value: 'hello@thenoodleshop.com' },
    { key: 'contactHours', value: 'Mon-Sun: 11am - 10pm' },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  const menuCount = await prisma.menuItem.count();
  if (menuCount === 0) {
    await prisma.menuItem.createMany({
      data: [
        { name: 'Spicy Tonkotsu Ramen', description: 'Rich pork broth with chashu, egg, and spicy oil', price: 15.99, category: 'Noodles' },
        { name: 'Shoyu Ramen', description: 'Clear soy sauce based broth with chicken', price: 13.99, category: 'Noodles' },
        { name: 'Pork Gyoza', description: 'Pan-fried dumplings', price: 6.99, category: 'Appetizers' },
        { name: 'Matcha Ice Cream', description: 'Homemade green tea ice cream', price: 5.99, category: 'Desserts' },
      ]
    });
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
