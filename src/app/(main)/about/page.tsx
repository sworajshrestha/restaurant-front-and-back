import prisma from "@/lib/prisma";

export default async function AboutPage() {
  const settings = await prisma.setting.findMany();
  const getSetting = (key: string) => settings.find(s => s.key === key)?.value || "";

  return (
    <div className="py-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-6">{getSetting('aboutTitle')}</h1>
            <div className="text-lg text-zinc-700 leading-relaxed whitespace-pre-wrap">
              {getSetting('aboutContent')}
            </div>
          </div>
          <div className="flex-1 w-full">
            <img
              src={getSetting('aboutImage')}
              alt="About Us"
              className="w-full h-[500px] object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
