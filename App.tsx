
import React, { useEffect, useRef, useState } from 'react';

// --- Components ---

// Updated ScrollReveal to handle props correctly including children
const ScrollReveal = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal-up ${className}`}>{children}</div>;
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  /* Fixed missing children for ScrollReveal wrap */
  <ScrollReveal className="mb-16">
    <span className="text-emerald font-bold tracking-[0.4em] text-[11px] uppercase block mb-4">{subtitle}</span>
    <h2 className="font-serif text-5xl md:text-7xl text-white">{title}</h2>
    <div className="h-[1px] w-24 bg-emerald mt-6"></div>
  </ScrollReveal>
);

const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-white bg-charcoal">
      
      {/* 1. Aura Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 aura-nav py-6 px-8 md:px-24 flex justify-between items-center">
        <div className="font-serif text-2xl font-bold tracking-tighter">
          FRY<span className="text-emerald italic">MASTER</span>
        </div>
        <div className="hidden lg:flex gap-12 text-[10px] font-bold tracking-[0.3em] uppercase opacity-70">
          <a href="#heritage" className="hover:text-emerald transition-colors">Heritage</a>
          <a href="#vault" className="hover:text-emerald transition-colors">The Vault</a>
          <a href="#grill" className="hover:text-emerald transition-colors">The Grill</a>
          <a href="#reserve" className="hover:text-emerald transition-colors">Booking</a>
        </div>
        <a href="#reserve" className="bg-emerald text-white px-8 py-3 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-500 ease-out hover:scale-110 hover:bg-[#14d496] hover:shadow-[0_0_20px_#10b981,0_0_40px_rgba(16,185,129,0.4)] active:scale-95">
          Reserve
        </a>
      </nav>

      {/* 2. Cinematic Hero */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover grayscale opacity-40 parallax-bg"
            style={{ transform: `scale(${1 + scrollY * 0.0005}) translateY(${scrollY * 0.2}px)` }}
            alt="Chef at Fire"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-transparent to-charcoal"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <ScrollReveal>
            <h1 className="font-serif text-6xl md:text-[8vw] leading-none mb-8 tracking-tighter">
              THE ARCHITECTS OF <br/> THE <span className="text-emerald italic">PRIMAL</span> FLAME
            </h1>
            <p className="text-platinum text-sm md:text-lg tracking-[0.2em] font-light uppercase">Established 1990 • Peshawar Heritage</p>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Heritage Split */}
      <section id="heritage" className="py-32 px-8 md:px-24 border-y border-white/5 bg-slate/30">
        <div className="grid md:grid-cols-2 gap-24 items-center max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-serif text-[15vw] md:text-[10vw] leading-none text-emerald/10 font-bold absolute -top-10 md:-top-20 -left-10 z-0 pointer-events-none">30 YEARS</h2>
            <div className="relative z-10">
              <h3 className="font-serif text-5xl text-white mb-8">Smoke and Lineage.</h3>
              <p className="text-platinum text-xl font-light leading-relaxed italic">
                "Thirty years of smoke, thirty years of heritage. We don't just cook; we curate a lineage of flavor that began in the charcoal pits of Peshawar."
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-emerald/20">
              <img src="https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=1200" alt="Mutton Rosh" className="w-full" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Signature Showcase */}
      <section className="py-32 bg-charcoal">
        <div className="max-w-5xl mx-auto px-8">
          <SectionHeading title="Signature Plate" subtitle="Chef's Recommendation" />
          <ScrollReveal>
            <div className="bg-slate p-8 md:p-16 rounded-[40px] border border-emerald/30 relative overflow-hidden group">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <h4 className="font-serif text-4xl md:text-6xl text-white">Mutton <br/> Chappal Kabab</h4>
                  <p className="text-platinum font-light italic text-lg leading-relaxed">
                    Prime ground mutton pressed with dried pomegranate, house-secret spices, and seared over a white-hot cast iron skillet.
                  </p>
                  <div className="text-3xl font-serif text-emerald">1995/- <span className="text-sm uppercase tracking-widest text-platinum ml-4">Premium Cut</span></div>
                </div>
                <div className="relative">
                  <img src="https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=1000" className="rounded-2xl shadow-emerald/20 shadow-2xl transition-transform duration-700 group-hover:scale-105" alt="Chappal Kabab" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. The Shinwari Vault */}
      <section id="vault" className="py-32 px-8 md:px-24 bg-slate/20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="The Vault" subtitle="Traditional Curation" />
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: "Mutton Karahi", price: "2990", img: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&q=80&w=800", desc: "Cooked in its own fat with local salt and sun-ripened tomatoes." },
              { name: "Mutton Rosh", price: "1100", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Siz3pTVanQzFfPX7hlocsQHI8xPFxo-KpA&s" },
              { name: "Special Namkeen", price: "2450", img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=800", desc: "Dry charred mutton chunks with a crystalline salt finish." }
            ].map((item, i) => (
              /* Fixed: Added content inside ScrollReveal and placed key correctly */
              <ScrollReveal key={i} className="bg-slate rounded-3xl overflow-hidden border border-white/5 hover:border-emerald/40 transition-all group">
                <div>
                  <div className="h-64 overflow-hidden">
                    <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.name} />
                  </div>
                  <div className="p-8">
                    <h5 className="font-serif text-2xl mb-2">{item.name}</h5>
                    <p className="text-platinum text-xs mb-6 italic">{item.desc}</p>
                    <div className="text-emerald font-bold">{item.price}/-</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Grill & BBQ Masonry */}
      <section id="grill" className="py-32 px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="The Grill Grid" subtitle="Open Pit Mastery" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="col-span-2 row-span-2 rounded-3xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="BBQ" />
              <div className="absolute inset-0 bg-emerald/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-center">
                  <p className="text-white font-bold tracking-widest">MALAI BOTI</p>
                  <p className="text-white text-2xl font-serif">1390/-</p>
                </div>
              </div>
            </div>
            {[
              "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1532636875304-0c89119d9b4d?auto=format&fit=crop&q=80&w=600",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqxXd-iSMFwLexlTJ1NJL24vPOueb8hos1Cg&s"
            ].map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden h-48 md:h-64">
                <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" alt="Grill Item" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Rice Specialty */}
      <section className="py-32 px-8 md:px-24 bg-slate/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2">
            <ScrollReveal>
              <div>
                <h3 className="font-serif text-5xl mb-8">Chicken Biryani</h3>
                <ul className="space-y-4 text-platinum font-light">
                  <li className="flex items-center gap-4"><span className="w-2 h-2 rounded-full bg-emerald"></span> Premium Sela Rice</li>
                  <li className="flex items-center gap-4"><span className="w-2 h-2 rounded-full bg-emerald"></span> Juicy Soft Chicken</li>
                  <li className="flex items-center gap-4"><span className="w-2 h-2 rounded-full bg-emerald"></span> Fragrant Saffron Infusion</li>
                </ul>
                <div className="mt-12 text-3xl font-serif text-white">890/-</div>
              </div>
            </ScrollReveal>
          </div>
          <div className="md:w-1/2 relative">
             <div className="absolute -inset-4 border border-emerald/20 translate-x-4 translate-y-4"></div>
             <img src="https://media.istockphoto.com/id/2156061746/photo/closeup-of-chicken-biryani-dish-served-on-a-wooden-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=-op9UNKbVJBg-XsEgeRfhbL8LkevHcjoF-gsQhGUTo8=" className="relative z-10 w-full h-full rounded-3xl shadow-2xl" alt="Pulao" />
          </div>
        </div>
      </section>

      {/* 8. Chinese Editorial */}
      <section className="py-32 px-8 md:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto relative">
          <div className="hidden md:block absolute -right-20 top-1/2 -translate-y-1/2 w-1/2 h-[120%] z-0">
            <img src="https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-40 " alt="Fusion" />
          </div>
          <div className="relative z-10 md:w-1/2">
            <SectionHeading title="Oriental Edit" subtitle="The Fusion Chapter" />
            <div className="space-y-12">
              <div className="flex justify-between items-baseline border-b border-white/5 pb-6 group cursor-pointer">
                <div>
                  <h4 className="text-2xl font-serif group-hover:text-emerald transition-colors">Chicken Manchurian</h4>
                  <p className="text-platinum text-xs mt-1 italic">Wok-tossed with ginger reduction.</p>
                </div>
                <span className="font-bold text-emerald">940/-</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-white/5 pb-6 group cursor-pointer">
                <div>
                  <h4 className="text-2xl font-serif group-hover:text-emerald transition-colors">Chicken Chowmein</h4>
                  <p className="text-platinum text-xs mt-1 italic">Authentic Szechuan spices.</p>
                </div>
                <span className="font-bold text-emerald">1150/-</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. The Steak House */}
      <section className="py-32 px-8 md:px-24 bg-slate">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            {/* Fixed: Wrapped content in ScrollReveal properly */}
            <ScrollReveal className="tilt-card">
              <div className="tilt-content">
                <img src="https://images.unsplash.com/photo-1633436375795-12b3b339712f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="w-full h-full rounded-3xl shadow-2xl" alt="Steak" />
              </div>
            </ScrollReveal>
            <div>
              <SectionHeading title="Steak Noir" subtitle="Prime Butchery" />
              <div className="space-y-12">
                <div className="bg-charcoal p-8 rounded-2xl border-l-4 border-emerald">
                  <h5 className="text-2xl font-serif mb-2">Verde Steak</h5>
                  <p className="text-platinum text-sm mb-4">Prime undercut with a signature emerald herb crust and roasted marrow.</p>
                  <div className="text-xl text-emerald">1410/-</div>
                </div>
                <div className="bg-charcoal p-8 rounded-2xl border-l-4 border-white/5">
                  <h5 className="text-2xl font-serif mb-2">Mexican Steak</h5>
                  <p className="text-platinum text-sm mb-4">Fiery chipotle glaze with roasted corn emulsion.</p>
                  <div className="text-xl text-emerald">1350/-</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Sea Food Minimal */}
      <section className="py-32 px-8 md:px-24">
        <div className="max-w-3xl mx-auto">
          <SectionHeading title="Ocean Harvest" subtitle="Freshly Curated" />
          <div className="space-y-12">
            {[
              { n: "Prawn Chilli Dry", p: "2190" },
              { n: "Grilled Red Snapper", p: "2450" },
              { n: "Finger Fish", p: "1650" }
            ].map((item, i) => (
              /* Fixed: Proper mapping with content inside ScrollReveal */
              <ScrollReveal key={i} className="flex justify-between items-center group">
                <div className="flex items-center gap-8">
                  <span className="text-platinum/20 font-serif text-4xl">0{i+1}</span>
                  <h3 className="text-3xl font-serif group-hover:text-emerald transition-all">{item.n}</h3>
                </div>
                <div className="h-[1px] flex-grow mx-8 bg-white/5"></div>
                <span className="text-xl font-bold text-emerald">{item.p}/-</span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Reservation Form */}
      <section id="reserve" className="py-32 px-8 md:px-24 bg-slate/30">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading title="Secure a Table" subtitle="Private Booking" />
          <form className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-platinum">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full py-4 minimal-input" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-platinum">Guest Count</label>
              <select className="w-full py-4 minimal-input appearance-none bg-transparent">
                <option className="bg-charcoal">02 PERSONS</option>
                <option className="bg-charcoal">04 PERSONS</option>
                <option className="bg-charcoal">08+ PERSONS</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-platinum">Date</label>
              <input type="date" className="w-full py-4 minimal-input" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-platinum">Time</label>
              <input type="time" className="w-full py-4 minimal-input" />
            </div>
            <div className="md:col-span-2 text-center pt-8">
              <button className="pulse-btn w-full md:w-auto px-20 py-5 rounded-full text-xs font-bold tracking-[0.4em] uppercase">
                Confirm Reservation
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 12. Grid Footer */}
      <footer className="pt-32 pb-12 px-8 md:px-24 border-t border-white/5">
        <div className="grid md:grid-cols-4 gap-16 max-w-7xl mx-auto">
          <div className="col-span-1 md:col-span-2">
            <div className="font-serif text-3xl font-bold mb-8">
              FRY<span className="text-emerald italic">MASTER</span>
            </div>
            <p className="text-platinum text-sm leading-relaxed max-w-sm italic">
              Experience the authentic art of fire-charred Peshawar heritage. Since 1990, we have been the guardians of the primal flame.
            </p>
          </div>
          <div>
            <h6 className="text-emerald font-bold tracking-[0.2em] uppercase text-[11px] mb-8">Location</h6>
            <p className="text-platinum text-sm leading-loose">
              District Charcoal, Block 08<br/>
              Gulshan-e-Iqbal, Karachi<br/>
              Pakistan
            </p>
          </div>
          <div>
            <h6 className="text-emerald font-bold tracking-[0.2em] uppercase text-[11px] mb-8">Contact</h6>
            <p className="text-platinum text-sm leading-loose">
              T: +92 300 0000000<br/>
              E: concierge@frymaster.pk<br/>
              H: 12:00 PM — 01:00 AM
            </p>
          </div>
        </div>
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold tracking-[0.3em] text-platinum/30 uppercase">
          <span>&copy; 2024 FRY MASTER GROUP.</span>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-emerald">Instagram</a>
            <a href="#" className="hover:text-emerald">Facebook</a>
            <a href="#" className="hover:text-emerald">Archive</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
