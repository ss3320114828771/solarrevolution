import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-slate-900/90 border-b border-yellow-500/30 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-yellow-400">SolarRev ☀️</h1>
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-yellow-400">Home</Link>
          <Link href="/info" className="hover:text-yellow-400">Info</Link>
          <Link href="/about" className="hover:text-yellow-400">About</Link>
          <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
        </div>
        <button className="md:hidden text-yellow-400">☰</button>
      </div>
    </nav>
  );
}