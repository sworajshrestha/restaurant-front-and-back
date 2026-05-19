import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import LogoutButton from "./LogoutButton";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white border-r flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
        </div>
        <nav className="p-4 space-y-2 flex-1">
          <Link href="/admin/reservations" className="block p-2 rounded hover:bg-gray-50">
            Reservations
          </Link>
          <Link href="/admin/menu" className="block p-2 rounded hover:bg-gray-50">
            Menu Items
          </Link>
          <Link href="/admin/settings" className="block p-2 rounded hover:bg-gray-50">
            Settings & Content
          </Link>
        </nav>
        <div className="p-4 border-t space-y-2">
          <Link href="/" className="block p-2 rounded hover:bg-gray-50 text-blue-500 text-center border">
            View Site
          </Link>
          <LogoutButton />
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
