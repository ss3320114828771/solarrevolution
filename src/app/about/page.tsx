import Image from 'next/image';

export default function AboutPage() {
  const values = [
    { title: "Our Mission", desc: "To accelerate the world's transition to sustainable energy through solar innovation.", icon: "🚀", color: "border-blue-500" },
    { title: "Our Vision", desc: "A planet where clean, renewable energy is free and accessible to every human being.", icon: "🌍", color: "border-green-500" },
    { title: "Our Tech", desc: "Utilizing the latest AI-driven grid management and high-efficiency PV materials.", icon: "⚡", color: "border-yellow-500" }
  ];

  return (
    <main className="pt-28 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
      {/* Introduction Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative rounded-3xl overflow-hidden border-2 border-yellow-500/30 animate-rgb-box">
          <Image 
            src="/n2.jpeg" 
            alt="Our Team and Tech" 
            width={600} 
            height={600} 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="space-y-6">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Driving the Change Since 2020
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            The Global Solar Energy Revolution isn't just a company—it's a movement. We started as a small group of engineers and environmentalists dedicated to making solar power the world's primary energy source. 
          </p>
          <p className="text-slate-400">
            Today, we collaborate with global partners to deploy massive solar farms and localized residential systems that are smarter, cheaper, and more durable than ever before.
          </p>
          
          <div className="flex gap-4 pt-4">
             <button className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full transition-all hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.4)]">
               Learn More
             </button>
          </div>
        </div>
      </section>

      {/* Poly-featured Core Values */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {values.map((item, idx) => (
          <div key={idx} className={`p-8 bg-slate-900/50 border-t-4 ${item.color} rounded-2xl hover:-translate-y-2 transition-transform duration-300`}>
            <span className="text-4xl mb-4 block">{item.icon}</span>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Customer Testimonials Section */}
      <section className="text-center">
        <h2 className="text-3xl font-bold mb-10 text-white">What Our <span className="text-yellow-400">Global Customers</span> Say</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="animate-rgb-box p-8 rounded-2xl italic text-slate-300">
            "Switching to the Solar Revolution system reduced my factory's energy costs by 60% in the first year. The tech is seamless!"
            <span className="block mt-4 not-italic font-bold text-yellow-500">— Sarah Jenkins, CEO of EcoFabric</span>
          </div>
          <div className="animate-rgb-box p-8 rounded-2xl italic text-slate-300">
            "The mobile app monitoring and the RGB smart-home integration make it feel like the future is already here."
            <span className="block mt-4 not-italic font-bold text-yellow-500">— Marcus Thorne, Homeowner</span>
          </div>
        </div>
      </section>
    </main>
  );
}