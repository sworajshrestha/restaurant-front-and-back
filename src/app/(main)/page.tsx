import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const settings = await prisma.setting.findMany();
  const getSetting = (key: string) => settings.find(s => s.key === key)?.value || "";

  return (
    <div>
      <section
        className="relative h-[80vh] flex items-center justify-center text-white"
        style={{
          backgroundImage: `url(${getSetting('heroImage')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">{getSetting('heroTitle')}</h1>
          <p className="text-xl md:text-2xl mb-8 font-light">{getSetting('heroSubtitle')}</p>
          <Link href="/reservation" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded text-lg font-medium transition">
            Book a Table
          </Link>
        </div>
      </section>

      <section className="py-20 bg-zinc-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Featured Favorites</h2>
          <Link href="/menu" className="text-red-600 hover:underline text-lg">View Full Menu &rarr;</Link>
        </div>
      </section>
    </div>
  );
}
