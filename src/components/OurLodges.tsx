import React from 'react';
import { Lodge } from '../types';
import { Star, ShieldAlert, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

interface OurLodgesProps {
  lodges: Lodge[];
  onSelectLodge: (lodge: Lodge) => void;
  searchParams: { checkIn: string; checkOut: string; guests: number } | null;
  searched: boolean;
}

export default function OurLodges({ lodges, onSelectLodge, searchParams, searched }: OurLodgesProps) {
  return (
    <section id="lodges" className="py-24 bg-[#0A0A0A] text-white relative border-b-2 border-[#1A1A1A]">
      {/* Absolute watermark representing the brutalist theme */}
      <div className="absolute top-10 left-10 opacity-3 pointer-events-none select-none z-0 hidden lg:block">
        <span className="text-[180px] font-black tracking-tighter leading-none text-white/5 uppercase font-serif">
          SNC
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-[#F27D26] uppercase block mb-3 font-bold">
            [ 02 — Elegant Sanctuaries ]
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-white font-black mb-5 tracking-tighter uppercase leading-none">
            {searched ? 'AVAILABLE SUITES.' : 'THE SANCTUARIES.'}
          </h2>
          <div className="h-[2px] w-24 bg-[#F27D26] mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed font-medium">
            {searched
              ? `Tailored selection for your requested escape from ${searchParams?.checkIn} to ${searchParams?.checkOut} for ${searchParams?.guests} guest(s).`
              : 'Our ultra-exclusive sanctuaries, structurally integrated into the ancient Bepease Escarpment. High-contrast architecture, infinity plunge pools, and bespoke Ghanaian craft curation.'}
          </p>

          {/* Active search filter tag */}
          {searched && searchParams && (
            <div id="active-search-tags" className="inline-flex items-center space-x-3 bg-neutral-900 border-2 border-[#F27D26] px-5 py-2 mt-6">
              <CheckCircle className="w-4 h-4 text-[#F27D26]" />
              <span className="font-mono text-xs tracking-wider text-neutral-300">
                ACTIVE SEARCH: <strong className="text-[#F27D26]">{searchParams.checkIn}</strong> TO <strong className="text-[#F27D26]">{searchParams.checkOut}</strong> • <strong className="text-[#F27D26]">{searchParams.guests} ADULT(S)</strong>
              </span>
            </div>
          )}
        </div>

        {lodges.length === 0 ? (
          <div id="no-lodges-found" className="text-center py-16 bg-[#141414] border-2 border-[#1A1A1A] max-w-xl mx-auto">
            <ShieldAlert className="w-12 h-12 text-[#F27D26] mx-auto mb-4" />
            <h3 className="font-serif text-2xl text-white font-black mb-2 uppercase tracking-tighter">NO SANCTUARIES OPEN.</h3>
            <p className="font-sans text-xs text-neutral-400 px-8">
              All of our exclusive lodges are fully booked for those dates, or do not accommodate that number of guests. Please select other dates or ask Kofi, our AI Concierge, for advice!
            </p>
          </div>
        ) : (
          <div id="lodges-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {lodges.map((lodge) => (
              <div
                key={lodge.id}
                id={`lodge-card-${lodge.id}`}
                className="bg-[#141414] border-2 border-white/5 rounded-none overflow-hidden flex flex-col group hover:border-[#F27D26] transition-all duration-300 shadow-2xl"
              >
                {/* Image panel */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={lodge.imageUrl}
                    alt={lodge.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-75 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent pointer-events-none" />

                  {/* Price Tag Overlay */}
                  <div className="absolute top-4 left-4 bg-neutral-950 border border-white/15 px-4 py-2 rounded-none text-center">
                    <span className="block font-mono text-[9px] uppercase text-neutral-500 tracking-widest font-bold">
                      RATE
                    </span>
                    <span className="font-serif text-xl text-[#F27D26] font-extrabold tracking-tighter">
                      ${lodge.pricePerNight}
                    </span>
                    <span className="block font-sans text-[8px] uppercase text-neutral-500 tracking-wider font-bold">
                      / NIGHT
                    </span>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute bottom-4 right-4 bg-neutral-950 border border-white/10 px-3 py-1 flex items-center space-x-1.5">
                    <Star className="w-3.5 h-3.5 text-[#F27D26] fill-[#F27D26]" />
                    <span className="font-mono text-xs font-bold text-white">
                      {lodge.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Content Panel */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] text-[#F27D26] uppercase tracking-[0.2em] font-bold">
                        {lodge.size} • CAPACITY: {lodge.capacity}
                      </span>
                      {lodge.cliffFacing && (
                        <span className="inline-flex items-center space-x-1 bg-[#F27D26]/10 border border-[#F27D26]/20 text-[#F27D26] text-[9px] uppercase tracking-widest px-2.5 py-0.5 font-mono font-bold">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>CLIFF FACING</span>
                        </span>
                      )}
                    </div>
                    
                    <h3 className="font-serif text-3xl text-white font-black uppercase tracking-tighter mb-3 group-hover:text-[#F27D26] transition-colors">
                      {lodge.name}
                    </h3>
                    
                    <p className="font-sans text-sm text-neutral-400 leading-relaxed mb-6 font-medium">
                      {lodge.description}
                    </p>

                    {/* Amenities list */}
                    <div className="border-t-2 border-white/5 pt-6 mb-8">
                      <span className="block font-mono text-[10px] text-white uppercase tracking-widest mb-4 font-bold">
                        [ AMENITIES ]
                      </span>
                      <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                        {lodge.amenities.slice(0, 6).map((amenity, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-neutral-300 text-xs font-mono">
                            <span className="w-1.5 h-1.5 bg-[#F27D26] rounded-none flex-shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Reserve Button */}
                  <button
                    id={`btn-reserve-${lodge.id}`}
                    onClick={() => onSelectLodge(lodge)}
                    className="w-full bg-transparent border-2 border-[#F27D26] hover:bg-[#F27D26] text-[#F27D26] hover:text-black font-mono text-xs tracking-widest uppercase font-bold py-3.5 rounded-none transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>RESERVE SANCTUARY</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
