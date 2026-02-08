export default function Footer() {
  const socials = [
    { name: 'YouTube', color: 'hover:text-red-500', url: '#' },
    { name: 'WhatsApp', color: 'hover:text-green-500', url: '#' },
    { name: 'Facebook', color: 'hover:text-blue-600', url: '#' },
    { name: 'GitHub', color: 'hover:text-purple-500', url: '#' },
    { name: 'Twitter', color: 'hover:text-sky-400', url: '#' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800 p-10 text-center">
      <div className="flex flex-wrap justify-center gap-6 mb-8">
        {socials.map((link) => (
          <a key={link.name} href={link.url} className={`text-xl font-bold transition-all ${link.color}`}>
            {link.name}
          </a>
        ))}
      </div>
      <p className="text-slate-500">© 2026 Solar Energy Revolution Project. All Rights Reserved.</p>
    </footer>
  );
}