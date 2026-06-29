import React, { useState } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'lodge' | 'suites' | 'experiences'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images = [
    {
      url: "/src/assets/images/lodge_hero_1782670964970.jpg",
      category: "lodge",
      title: "Sunset over Kwahu Cliffs",
      desc: "Our signature stone-and-teak architecture flanking the majestic mountain ridge at twilight."
    },
    {
      url: "/src/assets/images/cliffview_suite_1782670980742.jpg",
      category: "suites",
      title: "Cliffview Canopy Suite Interior",
      desc: "Plush king-size linens and warm lighting frame panoramic floor-to-ceiling glass mountain views."
    },
    {
      url: "/src/assets/images/kwahu_paragliding_1782670994810.jpg",
      category: "experiences",
      title: "Mt. Odweanoma Flight",
      desc: "Colorful paragliders floating effortlessly over the verdant valleys of the Eastern Region."
    },
    {
      url: "https://picsum.photos/seed/infinity/1024/768",
      category: "lodge",
      title: "The Valley Infinity Pool",
      desc: "Our heated infinity pool reflecting the orange and lavender hues of the Kwahu skies."
    },
    {
      url: "https://picsum.photos/seed/spatreatment/1024/768",
      category: "lodge",
      title: "The Cliffside Sanctuary Spa",
      desc: "Double-massage beds overlooking sheer cliffs, utilizing organic Shea butter and cocoa infusions."
    },
    {
      url: "https://picsum.photos/seed/villatub/1024/768",
      category: "suites",
      title: "Serenity Crest Basalt Tub",
      desc: "Deep-soaking volcanic basalt tub situated on a private terrace under a canopy of stars."
    }
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev === 0 ? filteredImages.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev === filteredImages.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-[#0A0A0A] text-white relative border-b-2 border-[#1A1A1A]">
      {/* Background watermark text for high impact typography styling */}
      <div className="absolute top-10 right-1/4 opacity-3 pointer-events-none select-none z-0 hidden lg:block">
        <span className="text-[180px] font-black tracking-tighter leading-none text-white/5 uppercase font-serif">
          PIC
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-[#F27D26] uppercase block mb-3 font-bold">
            [ 05 — Visual Splendor ]
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-white font-black mb-5 tracking-tighter uppercase leading-none">
            GALLERY & VIEWPOINTS.
          </h2>
          <div className="h-[2px] w-24 bg-[#F27D26] mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed font-medium">
            Take a visual tour through our exclusive sanctuaries, organic dining platforms, and the breathtaking cliffs that shape our majestic home.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" id="gallery-filters">
          {(['all', 'lodge', 'suites', 'experiences'] as const).map((cat) => (
            <button
              key={cat}
              id={`gallery-filter-btn-${cat}`}
              onClick={() => setFilter(cat)}
              className={`font-mono text-xs tracking-widest uppercase font-bold px-6 py-2.5 rounded-none border-2 transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#F27D26] text-black border-[#F27D26] shadow-md'
                  : 'text-neutral-400 border-[#1A1A1A] hover:text-white hover:border-[#F27D26]/60'
              }`}
            >
              {cat === 'all' ? '[ Show All ]' : `[ ${cat} ]`}
            </button>
          ))}
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
          {filteredImages.map((img, idx) => (
            <div
              key={idx}
              id={`gallery-item-${idx}`}
              onClick={() => setLightboxIndex(idx)}
              className="relative aspect-4/3 overflow-hidden rounded-none border-2 border-white/5 group cursor-pointer hover:border-[#F27D26] transition-all duration-300"
            >
              <img
                src={img.url}
                alt={img.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-75 group-hover:scale-102"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6" id={`gallery-overlay-${idx}`}>
                <div className="flex justify-end">
                  <span className="p-2 bg-neutral-900 border border-white/10 rounded-none">
                    <Eye className="w-4 h-4 text-[#F27D26]" />
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#F27D26] mb-1 block font-bold">
                    [ {img.category} ]
                  </span>
                  <h4 className="font-serif text-lg text-white font-extrabold uppercase tracking-tight mb-1">
                    {img.title}
                  </h4>
                  <p className="font-sans text-[10px] text-neutral-300 line-clamp-2 font-medium">
                    {img.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div id="gallery-lightbox" className="fixed inset-0 bg-neutral-950/98 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <button
            id="lightbox-close-btn"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-neutral-400 hover:text-white transition-colors p-2 cursor-pointer z-50"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            id="lightbox-prev-btn"
            onClick={handlePrev}
            className="absolute left-4 md:left-8 text-neutral-400 hover:text-white transition-colors p-2 cursor-pointer z-50 bg-neutral-900/60 rounded-none border-2 border-white/5"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            id="lightbox-next-btn"
            onClick={handleNext}
            className="absolute right-4 md:right-8 text-neutral-400 hover:text-white transition-colors p-2 cursor-pointer z-50 bg-neutral-900/60 rounded-none border-2 border-white/5"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[85vh] w-full flex flex-col justify-center items-center z-10">
            <img
              src={filteredImages[lightboxIndex].url}
              alt={filteredImages[lightboxIndex].title}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] object-contain rounded-none border-2 border-[#F27D26] shadow-2xl"
            />
            <div className="text-center mt-6 max-w-2xl">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-1.5 block font-bold">
                [ {filteredImages[lightboxIndex].category} ]
              </span>
              <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter mb-2">
                {filteredImages[lightboxIndex].title}
              </h3>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed font-medium">
                {filteredImages[lightboxIndex].desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
