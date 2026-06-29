import React, { useState, useEffect } from 'react';
import { Lodge, Booking } from './types';
import Navbar from './components/Navbar';
import BookingWidget from './components/BookingWidget';
import OurLodges from './components/OurLodges';
import Dining from './components/Dining';
import Experiences from './components/Experiences';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';
import ConciergeChat from './components/ConciergeChat';
import ShareModal from './components/ShareModal';
import { Compass, Calendar, Users, Phone, Mail, MapPin, ChevronDown, Award, Globe, Heart } from 'lucide-react';

export default function App() {
  const [lodges, setLodges] = useState<Lodge[]>([]);
  const [filteredLodges, setFilteredLodges] = useState<Lodge[]>([]);
  const [activeSection, setActiveSection] = useState('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [selectedLodge, setSelectedLodge] = useState<Lodge | null>(null);
  
  const [searchParams, setSearchParams] = useState<{ checkIn: string; checkOut: string; guests: number } | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sharedBooking, setSharedBooking] = useState<Booking | null>(null);

  // Check for shared booking / confirmation code in URL on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const bookingCode = params.get('booking') || params.get('code');
    if (bookingCode) {
      const lookupBooking = async () => {
        try {
          const response = await fetch(`/api/booking/lookup?code=${encodeURIComponent(bookingCode)}`);
          if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data) && data.length > 0) {
              setSharedBooking(data[0]);
              setIsBookingModalOpen(true);
            }
          }
        } catch (err) {
          console.error('Failed to look up shared booking:', err);
        }
      };
      lookupBooking();
    }
  }, []);

  // Fetch all lodges on load
  useEffect(() => {
    const loadLodges = async () => {
      try {
        const response = await fetch('/api/lodges');
        const data = await response.json();
        setLodges(data);
        setFilteredLodges(data);
      } catch (err) {
        console.error('Failed to fetch lodges:', err);
      }
    };
    loadLodges();
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'lodges', 'dining', 'experiences', 'gallery', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Availability Search
  const handleAvailabilitySearch = async (checkIn: string, checkOut: string, guests: number) => {
    setSearchLoading(true);
    setSearched(true);
    setSearchParams({ checkIn, checkOut, guests });

    try {
      const response = await fetch('/api/booking/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ checkIn, checkOut, guests })
      });
      const available = await response.json();
      setFilteredLodges(available);

      // Smoothly scroll to the lodges section so users can immediately see available suites!
      setTimeout(() => {
        const lodgesSection = document.getElementById('lodges');
        if (lodgesSection) {
          lodgesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setSearchLoading(false);
    }
  };

  // Open booking modal for selected room
  const handleSelectLodge = (lodge: Lodge) => {
    setSelectedLodge(lodge);
    setIsBookingModalOpen(true);
  };

  // Open booking modal for "Book Now" (no pre-selected suite)
  const handleBookNowClick = () => {
    setSelectedLodge(null);
    setIsBookingModalOpen(true);
  };

  // Scroll helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-neutral-950 text-white selection:bg-[#F27D26]/30 selection:text-[#F27D26] overflow-x-hidden antialiased">
      {/* Navigation */}
      <Navbar
        onBookNowClick={handleBookNowClick}
        onShareClick={() => setIsShareModalOpen(true)}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      {/* Hero Header */}
      <header
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 bg-neutral-950"
      >
        {/* Background Image with Overlay styling */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/lodge_hero_1782670964970.jpg"
            alt="Kwahu Serenity Lodge Sunset"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/70" />
        </div>

        {/* Hero Content Panel */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center justify-center space-y-8">
          
          {/* Hashtag & Welcome */}
          <div className="animate-fadeIn" id="hero-welcome">
            <span className="font-mono text-xs tracking-[0.4em] text-[#F27D26] uppercase bg-black border-2 border-[#F27D26] rounded-none px-6 py-2.5 font-bold">
              [ #EXPLOREKWAHU ]
            </span>
          </div>

          {/* Main Title Headings */}
          <div className="max-w-4xl space-y-4" id="hero-headings">
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white tracking-tighter leading-none uppercase font-black">
              DISCOVER THE MAJESTY OF KWAHU <br />
              <span className="text-[#F27D26] font-black">[ KWAHU SERENITY LODGE ]</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-neutral-300 max-w-xl mx-auto leading-relaxed font-bold uppercase tracking-wider">
              Your luxurious escape amidst the breathtaking cliffs and rich heritage of Ghana's Eastern Region.
            </p>
          </div>

          {/* Downward indicator */}
          <div className="pt-2 animate-bounce cursor-pointer" onClick={() => scrollToSection('lodges')} id="hero-scroll-indicator">
            <svg
              className="w-6 h-6 text-[#F27D26]"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>

          {/* Horizontal Search Widget exactly like screenshot */}
          <BookingWidget
            onSearch={handleAvailabilitySearch}
            loading={searchLoading}
          />
        </div>
      </header>

      {/* Main Sections */}
      <main id="main-content">
        {/* Lodges Showcase (filters automatically if dynamic search completes) */}
        <OurLodges
          lodges={filteredLodges}
          onSelectLodge={handleSelectLodge}
          searchParams={searchParams}
          searched={searched}
        />

        {/* Ghanaian-Fusion Dining Experience */}
        <Dining />

        {/* Kwahu Curated Adventures */}
        <Experiences />

        {/* Visual Splendor Media Gallery */}
        <Gallery />

        {/* Connect / Contact Forms and Map details */}
        <Contact />
      </main>

      {/* Trust Badges / Quick Brand Features bar */}
      <section className="py-12 bg-neutral-900 border-t-2 border-b-2 border-[#1A1A1A]" id="brand-features-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center space-y-2">
            <Award className="w-8 h-8 text-[#F27D26]" />
            <h4 className="font-serif text-base text-white font-bold uppercase tracking-wider">[ GOLD STANDARD SERVICES ]</h4>
            <p className="font-sans text-xs text-neutral-400 font-medium">Award-winning luxury blended with traditional hospitality.</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Globe className="w-8 h-8 text-[#F27D26]" />
            <h4 className="font-serif text-base text-white font-bold uppercase tracking-wider">[ HELIPAD CONNECTIONS ]</h4>
            <p className="font-sans text-xs text-neutral-400 font-medium">Private coordinate transfers from Kotoka International, Accra.</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Heart className="w-8 h-8 text-[#F27D26]" />
            <h4 className="font-serif text-base text-white font-bold uppercase tracking-wider">[ AUTHENTIC HERITAGE ]</h4>
            <p className="font-sans text-xs text-neutral-400 font-medium">Supporting local clay craft pottery and Adinkra elder artisans.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="main-footer" className="bg-neutral-950 py-12 border-t-2 border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-neutral-500 text-xs font-sans">
          <div className="flex items-center space-x-3">
            <span className="font-serif text-sm text-white uppercase tracking-widest font-black">KWAHU</span>
            <span className="text-[#F27D26] font-mono tracking-widest text-[10px] uppercase font-bold">[ SERENITY LODGE ]</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-neutral-400 font-mono text-[11px] font-bold">
            <button onClick={() => scrollToSection('home')} className="hover:text-[#F27D26] cursor-pointer uppercase tracking-wider">[ HOME ]</button>
            <button onClick={() => scrollToSection('lodges')} className="hover:text-[#F27D26] cursor-pointer uppercase tracking-wider">[ LODGES ]</button>
            <button onClick={() => scrollToSection('dining')} className="hover:text-[#F27D26] cursor-pointer uppercase tracking-wider">[ DINING ]</button>
            <button onClick={() => scrollToSection('experiences')} className="hover:text-[#F27D26] cursor-pointer uppercase tracking-wider">[ EXPERIENCES ]</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-[#F27D26] cursor-pointer uppercase tracking-wider">[ CONTACT ]</button>
          </div>

          <div className="text-center md:text-right font-medium">
            <p>© 2026 Kwahu Serenity Lodge. Built with world-class Ghanaian hospitality.</p>
            <p className="text-[10px] text-neutral-600 mt-1 font-mono">Coordinates: 6.5912° N, 0.7610° W</p>
          </div>
        </div>
      </footer>

      {/* Booking Checkout Voucher Modal Overlay */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setSharedBooking(null);
          if (window.history.pushState) {
            const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname;
            window.history.pushState({ path: newurl }, '', newurl);
          }
        }}
        selectedLodge={selectedLodge}
        lodgesList={lodges}
        initialCheckIn={searchParams?.checkIn || new Date(Date.now() + 86400000).toISOString().split('T')[0]}
        initialCheckOut={searchParams?.checkOut || new Date(Date.now() + 259200000).toISOString().split('T')[0]}
        initialGuests={searchParams?.guests || 1}
        initialBookingConfirmation={sharedBooking}
      />

      {/* Floating AI Butler Concierge Chat */}
      <ConciergeChat />

      {/* Ambassador App Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
