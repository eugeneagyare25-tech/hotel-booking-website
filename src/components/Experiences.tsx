import React from 'react';
import { Compass, Wind, Footprints, History, Sparkles, MapPin } from 'lucide-react';

export default function Experiences() {
  const experiencesList = [
    {
      id: "exp-paragliding",
      title: "Exhilarating Kwahu Paragliding",
      tagline: "Scream through the skies of Mt. Odweanoma",
      desc: "Soar like an eagle with certified tandem pilots launching from Mt. Odweanoma. Glide over the sprawling, lush green hills and pristine valleys of Kwahu in a breathtaking 20-minute flight.",
      duration: "2.5 Hours total",
      difficulty: "Thrilling / Adventurous",
      icon: <Wind className="w-6 h-6 text-[#c5a880]" />,
      imageUrl: "/src/assets/images/kwahu_paragliding_1782670994810.jpg"
    },
    {
      id: "exp-canopy",
      title: "Odweanoma Canopy Walk & Eco-Trail",
      tagline: "Walk amidst the giants of the West African forest",
      desc: "Cross hanging suspension bridges suspended high in the tropical mahogany tree canopy. End at the beautiful Bepease Falls platform for an organic picnic of local fresh fruits and palm wine.",
      duration: "3 Hours",
      difficulty: "Moderate",
      icon: <Footprints className="w-6 h-6 text-[#c5a880]" />,
      imageUrl: "https://picsum.photos/seed/canopywalk/800/600"
    },
    {
      id: "exp-caves",
      title: "Ancestral Caves & Cave of Echoes",
      tagline: "Step back into historical Akan migration secrets",
      desc: "Explore deep, beautiful sandstone caverns and sacred chambers with our local historian. Hear the natural acoustic resonance that Kwahu clans used as long-distance warning sirens during the 17th century.",
      duration: "2 Hours",
      difficulty: "Easy / Informative",
      icon: <History className="w-6 h-6 text-[#c5a880]" />,
      imageUrl: "https://picsum.photos/seed/caves/800/600"
    },
    {
      id: "exp-pottery",
      title: "Artisan Pottery & Adinkra Workshop",
      tagline: "Mold the rich red earth of Kwahu",
      desc: "Join a private workshop led by Bepease village master pottery elders. Learn how to mold the red clay of the escarpment into traditional vessels, and stamp personalized raw cotton linen with hand-carved sacred Adinkra symbols.",
      duration: "1.5 Hours",
      difficulty: "Creative / Relaxing",
      icon: <Sparkles className="w-6 h-6 text-[#c5a880]" />,
      imageUrl: "https://picsum.photos/seed/pottery/800/600"
    }
  ];

  return (
    <section id="experiences" className="py-24 bg-[#0A0A0A] text-white relative border-b-2 border-[#1A1A1A]">
      {/* Background watermark text for high impact typography styling */}
      <div className="absolute top-10 left-1/4 opacity-3 pointer-events-none select-none z-0 hidden lg:block">
        <span className="text-[180px] font-black tracking-tighter leading-none text-white/5 uppercase font-serif">
          EXP
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-[#F27D26] uppercase block mb-3 font-bold">
            [ 04 — Curated Adventures ]
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-white font-black mb-5 tracking-tighter uppercase leading-none">
            KWAHU EXPERIENCES.
          </h2>
          <div className="h-[2px] w-24 bg-[#F27D26] mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed font-medium">
            From high-adrenaline paragliding launches to peaceful ancestral cave explorations, we connect you with the vibrant living history and geography of Ghana's Eastern Region.
          </p>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12" id="experiences-grid">
          {experiencesList.map((exp) => (
            <div
              key={exp.id}
              id={`experience-card-${exp.id}`}
              className="bg-[#141414] border-2 border-white/5 rounded-none overflow-hidden flex flex-col sm:flex-row group hover:border-[#F27D26] transition-all duration-300 shadow-xl"
            >
              {/* Image box */}
              <div className="relative w-full sm:w-2/5 aspect-4/3 sm:aspect-auto overflow-hidden">
                <img
                  src={exp.imageUrl}
                  alt={exp.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-75 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-neutral-950 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Text content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 bg-[#F27D26]/10 border border-[#F27D26]/20 rounded-none">
                      {React.cloneElement(exp.icon, { className: "w-6 h-6 text-[#F27D26]" })}
                    </div>
                    <span className="font-mono text-[9px] uppercase text-[#F27D26] tracking-widest bg-neutral-950 border border-white/10 px-2.5 py-1 rounded-none">
                      {exp.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl text-white font-extrabold uppercase tracking-tight mb-1 group-hover:text-[#F27D26] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="font-sans text-[11px] text-[#F27D26]/90 italic mb-4 font-medium">
                    {exp.tagline}
                  </p>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed font-medium">
                    {exp.desc}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-neutral-400 tracking-wider">
                    INTENSITY: <strong className="text-white uppercase">{exp.difficulty}</strong>
                  </span>
                  <span className="inline-flex items-center space-x-1.5 text-[#F27D26] text-xs font-bold tracking-wider font-mono uppercase">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Inquire Now</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Travel Tip Panel */}
        <div className="mt-16 bg-[#141414] border-2 border-[#1A1A1A] rounded-none p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6" id="experiences-tips">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-[#F27D26]/10 border border-[#F27D26]/25 rounded-none mt-1">
              <Compass className="w-5 h-5 text-[#F27D26]" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-white font-extrabold uppercase tracking-tight mb-1">PLANNING YOUR ADVENTURE</h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed max-w-2xl font-medium">
                Paragliding flights are heavily dependent on wind directions. While tandem flights are available year-round, the absolute peak season is during the annual Kwahu Easter Festival. We strongly recommend booking 30 days in advance to secure pilot availability.
              </p>
            </div>
          </div>
          <button
            id="btn-ask-tips-concierge"
            onClick={() => {
              // Scroll to chat
              const chatBtn = document.getElementById("floating-chat-button");
              if (chatBtn) chatBtn.click();
            }}
            className="flex-shrink-0 bg-[#F27D26] hover:bg-white hover:text-black text-black font-mono text-xs tracking-widest uppercase font-bold px-6 py-3 border-2 border-[#F27D26] hover:border-white transition-all cursor-pointer"
          >
            Ask Kofi (AI Concierge)
          </button>
        </div>
      </div>
    </section>
  );
}
