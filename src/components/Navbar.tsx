import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold tracking-widest uppercase">
          Noodle Shop
        </Link>
        <div className="space-x-6 font-medium">
          <Link href="/" className="hover:text-red-500 transition">Home</Link>
          <Link href="/menu" className="hover:text-red-500 transition">Menu</Link>
          <Link href="/about" className="hover:text-red-500 transition">About</Link>
          <Link href="/contact" className="hover:text-red-500 transition">Contact</Link>
          <Link href="/reservation" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition">Book a Table</Link>
        </div>
      </div>
    </nav>
  );
}
