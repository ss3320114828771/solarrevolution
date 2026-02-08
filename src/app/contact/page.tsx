import React from 'react';

export default function ContactPage() {
  const socialLinks = [
    { name: 'YouTube', color: 'bg-red-600', hover: 'hover:shadow-[0_0_20px_#dc2626]', url: '#' },
    { name: 'WhatsApp', color: 'bg-green-600', hover: 'hover:shadow-[0_0_20px_#16a34a]', url: '#' },
    { name: 'Facebook', color: 'bg-blue-600', hover: 'hover:shadow-[0_0_20px_#2563eb]', url: '#' },
    { name: 'GitHub', color: 'bg-slate-700', hover: 'hover:shadow-[0_0_20px_#334155]', url: '#' },
    { name: 'Twitter', color: 'bg-sky-500', hover: 'hover:shadow-[0_0_20px_#0ea5e9]', url: '#' },
  ];

  return (
    <main className="pt-28 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-black mb-4 text-white">
          Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Touch</span>
        </h1>
        <p className="text-slate-400">Have questions about the Solar Revolution? Our team is ready to help.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Form Section */}
        <div className="animate-rgb-box p-8 rounded-3xl backdrop-blur-md">
          <h2 className="text-2xl font-bold mb-6 text-yellow-400">Send a Message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 focus:outline-none focus:border-yellow-500 transition" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 focus:outline-none focus:border-orange-500 transition" placeholder="How can we help you?"></textarea>
            </div>
            <button className="w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg font-bold text-black hover:scale-[1.02] transition-transform shadow-lg">
              Send Message
            </button>
          </form>
        </div>

        {/* Directions & Socials Section */}
        <div className="space-y-8">
          {/* Directions / Map Placeholder */}
          <div className="rounded-3xl overflow-hidden border border-slate-700 h-64 relative group">
            <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
              {/* This represents where a Google Map would embed */}
              <div className="text-center">
                <span className="text-5xl mb-2 block">📍</span>
                <p className="text-slate-400 font-mono">123 Solar Way, Helios City, 2026</p>
                <p className="text-xs text-yellow-500 mt-2 uppercase tracking-widest">Global Headquarters</p>
              </div>
            </div>
            {/* Overlay for "Attractive" effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60"></div>
          </div>

          {/* Social Media Grid */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-center lg:text-left">Connect With Us</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className={`${social.color} ${social.hover} p-4 rounded-xl text-center font-bold text-white transition-all duration-300 transform hover:-translate-y-1`}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info Box */}
          <div className="p-6 bg-slate-900/80 border border-yellow-500/20 rounded-2xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl text-yellow-400">📞</span>
              <p className="text-slate-200">+1 (555) SOLAR-REV</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl text-blue-400">📧</span>
              <p className="text-slate-200">hello@solarrevolution.com</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}