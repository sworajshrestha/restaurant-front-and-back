export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-8">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} Noodle Shop. All rights reserved.</p>
      </div>
    </footer>
  );
}
