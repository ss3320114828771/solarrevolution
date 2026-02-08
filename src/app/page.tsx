import Image from 'next/image';

export default function Home() {
  return (
    <main className="pt-24 px-4 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h2 className="text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">
          The Global Solar Energy Revolution
        </h2>
        <p className="text-lg text-slate-300 max-w-3xl mx-auto">
          We are entering a new era. Solar energy is no longer an alternative; it is the primary 
          catalyst for global sustainability. By harnessing the sun, we decentralize power, 
          reduce carbon footprints, and ensure energy security for future generations.
        </p>
      </section>

      {/* Advanced RGB Boxed Feature */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="animate-rgb-box p-6 rounded-2xl text-center">
          <Image src="/n1.jpeg" alt="Solar 1" width={400} height={250} className="rounded-lg mb-4" />
          <h3 className="text-xl font-bold">Innovation</h3>
          <p className="text-sm">High-efficiency photovoltaic cells for every home.</p>
        </div>
        <div className="animate-rgb-box p-6 rounded-2xl text-center">
          <Image src="/n2.jpeg" alt="Solar 2" width={400} height={250} className="rounded-lg mb-4" />
          <h3 className="text-xl font-bold">Storage</h3>
          <p className="text-sm">Next-gen battery tech to keep you powered all night.</p>
        </div>
        <div className="animate-rgb-box p-6 rounded-2xl text-center">
          <Image src="/ne.jpeg" alt="Solar Extra" width={400} height={250} className="rounded-lg mb-4" />
          <h3 className="text-xl font-bold">Connectivity</h3>
          <p className="text-sm">Smart grid integration for a truly global network.</p>
        </div>
      </div>

      {/* YouTube Video Section */}
      <div className="w-full aspect-video rounded-3xl overflow-hidden border-4 border-yellow-500/50 shadow-2xl mb-16">
        <iframe 
          className="w-full h-full"
          src="https://www.youtube.com/embed/gCbGmAFqLoU" 
          title="Solar Energy Revolution"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>
    </main>
  );
}