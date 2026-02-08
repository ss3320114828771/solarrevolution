import Image from 'next/image';

export default function InfoPage() {
  return (
    <main className="pt-28 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-500 to-red-500">
          The Solar Blueprint
        </h1>
        <div className="h-1 w-32 bg-yellow-500 mx-auto rounded-full shadow-[0_0_15px_#eab308]"></div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Advanced Explanatory Note */}
        <div className="space-y-6 text-slate-200 leading-relaxed">
          <div className="animate-rgb-box p-8 rounded-3xl border border-white/10 backdrop-blur-xl">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">The Revolution Explained</h2>
            <p>
              The <strong>Global Solar Energy Revolution</strong> is more than just installing panels; it is a fundamental shift in how humanity interacts with the planet. For decades, we relied on finite, carbon-heavy resources. Today, we capture the 173,000 terawatts of solar energy that strike the Earth continuously.
            </p>
            <p className="mt-4">
              This transition is driven by three main pillars: 
              <span className="text-orange-400 font-semibold"> Efficiency, Storage, and Accessibility.</span> 
              With modern photovoltaic cells, we are now reaching efficiency levels previously thought impossible, while lithium-sulfur and solid-state batteries ensure the sun's power is available 24/7.
            </p>
          </div>

          <div className="p-6 border-l-4 border-yellow-500 bg-yellow-500/5 rounded-r-xl">
            <p className="italic text-slate-400">
              "Every hour, enough sunlight strikes the Earth to provide the entire world's energy needs for one full year. The revolution is about finally learning how to use it."
            </p>
          </div>
        </div>

        {/* Visual Multi-layered Feature Section */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-white/10">
             {/* Main Info Image */}
            <Image 
              src="/ne.jpeg" 
              alt="Advanced Solar Technology" 
              width={800} 
              height={500} 
              className="w-full h-auto object-cover transform transition duration-700 hover:scale-105"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">Next-Gen PV Infrastructure</h3>
              <p className="text-slate-400 text-sm">Visualizing the integration of solar glass and flexible panels into modern urban architecture.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Poly-featured Stats Section */}
      <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "CO2 Reduced", val: "4.5 Gigatons", color: "text-blue-400" },
          { label: "Global Adoption", val: "68%", color: "text-green-400" },
          { label: "Energy Cost", val: "-40% Lower", color: "text-yellow-400" }
        ].map((stat, i) => (
          <div key={i} className="animate-rgb-box p-8 rounded-2xl text-center group hover:bg-slate-800/50 transition">
            <p className="text-slate-400 uppercase tracking-widest text-xs mb-2">{stat.label}</p>
            <p className={`text-3xl font-black ${stat.color}`}>{stat.val}</p>
          </div>
        ))}
      </section>
    </main>
  );
}