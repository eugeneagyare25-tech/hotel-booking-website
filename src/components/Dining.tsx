import React, { useState } from 'react';
import { ChefHat, GlassWater, Clock, Utensils } from 'lucide-react';

export default function Dining() {
  const [activeTab, setActiveTab] = useState<'restaurant' | 'lounge'>('restaurant');

  const starters = [
    { name: "Slow-Cooked Jollof Arancini", price: "$16", desc: "Crispy spiced Jollof rice sphere filled with local cheese, served over an aromatic tomato-bell pepper emulsion and garnished with hand-foraged micro-coriander." },
    { name: "Spiced Yam & Plantain Croquettes", price: "$14", desc: "Velvety local white yam and sweet plantain croquettes coated in cassava crumbs, served with a tangy ginger-habanero chili dipping cream." }
  ];

  const mains = [
    { name: "Obuo Charcoal-Grilled Lobster Tail", price: "$42", desc: "Succulent Atlantic lobster tail flame-grilled over local acacia coals, glazed with a sweet spicy mango chili reduction and served with buttered wild spinach." },
    { name: "Cocoa-Rubbed Beef Tenderloin", price: "$38", desc: "Prime organic beef tenderloin encrusted with dark Ashanti cocoa and local spices, paired with a rich groundnut puree, glazed baby carrots, and natural red wine jus." },
    { name: "Red-Red Sea Bream Fillet", price: "$34", desc: "Crispy skin wild sea bream fillet resting on a bed of slow-stewed palm honey black-eyed beans, served with sweet caramelized plantain fans." }
  ];

  const cocktails = [
    { name: "Sobolo Hibiscus Gold", price: "$15", desc: "House-steeped Ghanaian hibiscus flowers, cold-pressed organic ginger root, fresh lime juice, premium artisanal gin, topped with physical 24k gold flakes." },
    { name: "Ashanti Cocoa Old Fashioned", price: "$16", desc: "Small-batch bourbon, house-made roasted Ghanaian cocoa bean bitters, orange rind oil, sweetened with organic honey." },
    { name: "Palm Breeze Cooler", price: "$14", desc: "Fresh organic local palm wine infused with lemongrass syrup, crushed lime, fresh mint sprigs, and single-origin dark rum." }
  ];

  return (
    <section id="dining" className="py-24 bg-[#0A0A0A] text-white relative border-b-2 border-[#1A1A1A]">
      {/* Dynamic theme watermark absolute positioned background */}
      <div className="absolute top-10 right-10 opacity-3 pointer-events-none select-none z-0 hidden lg:block">
        <span className="text-[180px] font-black tracking-tighter leading-none text-white/5 uppercase font-serif">
          OBU
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-[#F27D26] uppercase block mb-3 font-bold">
            [ 03 — Culinary Masterpieces ]
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-white font-black mb-5 tracking-tighter uppercase leading-none">
            GHANAIAN FUSION DINING.
          </h2>
          <div className="h-[2px] w-24 bg-[#F27D26] mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed font-medium">
            Experience the culinary heritage of West Africa redefined by world-class techniques. Dine on the edge of the world overlooking the mist-filled valleys of Kwahu.
          </p>
        </div>

        {/* Tab select Buttons */}
        <div className="flex justify-center mb-12" id="dining-tabs">
          <div className="bg-neutral-950 p-2 rounded-none border-2 border-[#1A1A1A] inline-flex space-x-2">
            <button
              id="dining-tab-restaurant"
              onClick={() => setActiveTab('restaurant')}
              className={`flex items-center space-x-2.5 px-6 py-3 rounded-none font-mono text-xs tracking-wider uppercase font-bold transition-all cursor-pointer ${
                activeTab === 'restaurant'
                  ? 'bg-[#F27D26] text-black shadow-lg'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <ChefHat className="w-4 h-4" />
              <span>OBUO RESTAURANT</span>
            </button>
            <button
              id="dining-tab-lounge"
              onClick={() => setActiveTab('lounge')}
              className={`flex items-center space-x-2.5 px-6 py-3 rounded-none font-mono text-xs tracking-wider uppercase font-bold transition-all cursor-pointer ${
                activeTab === 'lounge'
                  ? 'bg-[#F27D26] text-black shadow-lg'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <GlassWater className="w-4 h-4" />
              <span>THE HORIZON LOUNGE</span>
            </button>
          </div>
        </div>

        {/* Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="dining-content">
          {/* Menu Card */}
          <div className="lg:col-span-7 bg-[#141414] border-2 border-white/5 rounded-none p-6 sm:p-10 shadow-2xl">
            {activeTab === 'restaurant' ? (
              <div id="obuo-restaurant-menu">
                <div className="flex items-center justify-between border-b-2 border-white/5 pb-4 mb-8">
                  <div>
                    <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter">OBUO CLIFFSIDE RESTAURANT</h3>
                    <p className="font-mono text-xs text-[#F27D26] uppercase tracking-wider mt-1">[ Fine-Dining Ghanaian-Fusion ]</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-neutral-400 flex items-center space-x-1.5 justify-end">
                      <Clock className="w-3.5 h-3.5 text-[#F27D26]" />
                      <span>18:00 - 22:30</span>
                    </span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5 uppercase tracking-wider">Reservations Required</span>
                  </div>
                </div>

                {/* Starters Section */}
                <div className="mb-10">
                  <div className="flex items-center space-x-2 mb-6">
                    <Utensils className="w-4 h-4 text-[#F27D26]" />
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F27D26] font-bold">[ Starters & Small Plates ]</h4>
                  </div>
                  <div className="space-y-6">
                    {starters.map((dish, i) => (
                      <div key={i} className="group border-b border-white/5 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-baseline mb-1">
                          <h5 className="font-serif text-lg text-white font-extrabold uppercase tracking-tight group-hover:text-[#F27D26] transition-colors">{dish.name}</h5>
                          <span className="font-mono text-base text-[#F27D26] font-bold">{dish.price}</span>
                        </div>
                        <p className="font-sans text-xs text-neutral-400 leading-relaxed font-medium">{dish.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mains Section */}
                <div>
                  <div className="flex items-center space-x-2 mb-6">
                    <Utensils className="w-4 h-4 text-[#F27D26]" />
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F27D26] font-bold">[ Signature Mains ]</h4>
                  </div>
                  <div className="space-y-6">
                    {mains.map((dish, i) => (
                      <div key={i} className="group border-b border-white/5 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-baseline mb-1">
                          <h5 className="font-serif text-lg text-white font-extrabold uppercase tracking-tight group-hover:text-[#F27D26] transition-colors">{dish.name}</h5>
                          <span className="font-mono text-base text-[#F27D26] font-bold">{dish.price}</span>
                        </div>
                        <p className="font-sans text-xs text-neutral-400 leading-relaxed font-medium">{dish.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div id="horizon-lounge-menu">
                <div className="flex items-center justify-between border-b-2 border-white/5 pb-4 mb-8">
                  <div>
                    <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter">THE HORIZON LOUNGE</h3>
                    <p className="font-mono text-xs text-[#F27D26] uppercase tracking-wider mt-1">[ Craft Cocktails & Spirits ]</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-neutral-400 flex items-center space-x-1.5 justify-end">
                      <Clock className="w-3.5 h-3.5 text-[#F27D26]" />
                      <span>12:00 - 00:00</span>
                    </span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5 uppercase tracking-wider">Walk-Ins Welcome</span>
                  </div>
                </div>

                {/* Cocktails List */}
                <div className="mb-10">
                  <div className="flex items-center space-x-2 mb-6">
                    <GlassWater className="w-4 h-4 text-[#F27D26]" />
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F27D26] font-bold">[ Bespoke Cliffside Cocktails ]</h4>
                  </div>
                  <div className="space-y-6">
                    {cocktails.map((drink, i) => (
                      <div key={i} className="group border-b border-white/5 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-baseline mb-1">
                          <h5 className="font-serif text-lg text-white font-extrabold uppercase tracking-tight group-hover:text-[#F27D26] transition-colors">{drink.name}</h5>
                          <span className="font-mono text-base text-[#F27D26] font-bold">{drink.price}</span>
                        </div>
                        <p className="font-sans text-xs text-neutral-400 leading-relaxed font-medium">{drink.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wine & Bites Info */}
                <div className="bg-[#141414] border-2 border-white/5 rounded-none p-5">
                  <h4 className="font-mono text-xs text-[#F27D26] font-bold uppercase tracking-wider mb-2">[ Acoustic Sunsets ]</h4>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed font-medium">
                    Join us every Friday and Saturday sunset for live classical jazz and acoustic harp performances by local musicians, perfectly paired with our organic cocoa nib chocolate tasting boards.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Dining Promo Info/Aesthetics */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between space-y-8">
            <div className="relative aspect-4/3 lg:aspect-square overflow-hidden rounded-none border-2 border-white/5 group">
              <img
                src="https://picsum.photos/seed/dining/800/800?blur=1"
                alt="Boutique dining at Kwahu"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-75 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-mono text-[9px] uppercase text-[#F27D26] tracking-widest block mb-1 font-bold">SCENIC AMBIENCE</span>
                <h4 className="font-serif text-2xl text-white font-black uppercase tracking-tighter mb-2">OBUO DINING TERRACE</h4>
                <p className="font-sans text-xs text-neutral-300 leading-relaxed font-medium">
                  Perched directly on a sheer cliff edge, with a spectacular visual drop of 400 meters below. Best experienced during the twilight hours.
                </p>
              </div>
            </div>

            <div className="bg-[#141414] border-2 border-white/5 p-8 rounded-none">
              <h4 className="font-mono text-xs text-[#F27D26] uppercase tracking-widest mb-3 font-bold">[ DIETARY CUSTOMIZATION ]</h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed font-medium">
                As a bespoke boutique lodge, our culinary team is honored to tailor any dish on the menu to meet vegan, gluten-free, or specific allergen requirements. Mepa wo kyɛw, simply coordinate with Kofi or notify your private butler upon arrival.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
