import prisma from "@/lib/prisma";

export default async function MenuPage() {
  const menuItems = await prisma.menuItem.findMany({
    orderBy: { category: 'asc' }
  });

  const categories = Array.from(new Set(menuItems.map(item => item.category)));

  return (
    <div className="py-20 bg-zinc-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-12">Our Menu</h1>

        {categories.map(category => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold border-b-2 border-red-600 pb-2 mb-6 inline-block uppercase tracking-wide">{category}</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {menuItems.filter(item => item.category === category).map(item => (
                <div key={item.id} className="flex flex-col bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-xl font-bold text-zinc-900">{item.name}</h3>
                    <span className="text-lg font-medium text-red-600">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-zinc-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
