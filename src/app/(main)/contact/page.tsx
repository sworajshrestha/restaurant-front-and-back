import prisma from "@/lib/prisma";

export default async function ContactPage() {
  const settings = await prisma.setting.findMany();
  const getSetting = (key: string) => settings.find(s => s.key === key)?.value || "";

  return (
    <div className="py-20 min-h-screen bg-zinc-50">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-12">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6 border-b pb-4">Get in Touch</h2>
            <div className="space-y-4 text-lg">
              <p><strong>Address:</strong><br/>{getSetting('contactAddress')}</p>
              <p><strong>Phone:</strong><br/>{getSetting('contactPhone')}</p>
              <p><strong>Email:</strong><br/>{getSetting('contactEmail')}</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6 border-b pb-4">Opening Hours</h2>
            <div className="text-lg whitespace-pre-wrap">
              {getSetting('contactHours')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
