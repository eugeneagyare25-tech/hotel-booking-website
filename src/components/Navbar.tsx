import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, Phone, Share2 } from 'lucide-react';

interface NavbarProps {
  onBookNowClick: () => void;
  onShareClick: () => void;
  activeSection: string;
  scrollToSection: (id: string) => void;
}

export default function Navbar({ onBookNowClick, onShareClick, activeSection, scrollToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home', num: '01' },
    { name: 'Lodges', id: 'lodges', num: '02' },
    { name: 'Dining', id: 'dining', num: '03' },
    { name: 'Experiences', id: 'experiences', num: '04' },
    { name: 'Gallery', id: 'gallery', num: '05' },
    { name: 'Contact', id: 'contact', num: '06' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-950/98 py-3 border-b-2 border-[#1A1A1A] shadow-2xl'
          : 'bg-gradient-to-b from-neutral-950/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="navbar-logo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => scrollToSection('home')}
          >
            {/* Styled Orange Bird Logo representing Ghanaian beauty & flight */}
            <div className="text-[#F27D26] transition-transform duration-300 group-hover:scale-105">
              <svg
                className="w-9 h-9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1-15.3c.02-.03.04-.06.07-.09.11-.11.23-.21.36-.29.4-.24.9-.32 1.37-.22a2 2 0 0 1 1.48 1.48c.1.47.02.97-.22 1.37-.08.13-.18.25-.29.36l-.09.07m-2.7 2.7l4.3-4.3M6.3 17.7l11.4-11.4" />
                <path d="M6 12h3M12 18v-3" />
                <path d="M18 12h-3m-3-6v3" />
              </svg>
            </div>
            <div>
              <span className="block font-serif text-xl tracking-tighter text-white uppercase font-black">
                Kwahu
              </span>
              <span className="block font-mono text-[9px] tracking-widest text-[#F27D26] uppercase">
                Serenity_Lodge
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div id="desktop-nav-links" className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => scrollToSection(link.id)}
                className={`font-mono text-xs tracking-wider uppercase transition-all relative py-1 cursor-pointer flex items-center gap-1.5 ${
                  activeSection === link.id
                    ? 'text-[#F27D26] font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span className="opacity-40 text-[10px]">{link.num} —</span>
                <span>{link.name}</span>
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F27D26]" />
                )}
              </button>
            ))}
          </div>

          {/* Book Now & Share Buttons Desktop */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              id="desktop-share-btn"
              onClick={onShareClick}
              className="bg-neutral-900 hover:bg-[#F27D26] text-[#F27D26] hover:text-black font-mono text-xs tracking-widest uppercase font-bold px-4 py-2 border-2 border-[#F27D26]/30 hover:border-[#F27D26] transition-all duration-300 flex items-center space-x-2 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share App</span>
            </button>
            <button
              id="desktop-book-btn"
              onClick={onBookNowClick}
              className="bg-[#F27D26] hover:bg-white text-black font-mono text-xs tracking-widest uppercase font-bold px-5 py-2 border-2 border-[#F27D26] hover:border-white transition-all duration-300 shadow-md cursor-pointer"
            >
              Book Stay
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-[#F27D26] transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-dropdown"
          className="md:hidden bg-neutral-950 border-b-2 border-[#1A1A1A] px-4 py-6 space-y-4 animate-fadeIn"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-link-${link.id}`}
                onClick={() => {
                  scrollToSection(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`font-mono text-left text-xs tracking-widest uppercase py-2 border-b border-white/5 flex items-center gap-2 ${
                  activeSection === link.id ? 'text-[#F27D26] font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span className="opacity-40">{link.num} —</span>
                <span>{link.name}</span>
              </button>
            ))}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                id="mobile-share-btn"
                onClick={() => {
                  onShareClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-neutral-900 text-[#F27D26] font-mono text-xs tracking-widest uppercase font-bold py-3 border-2 border-[#F27D26]/30 flex items-center justify-center space-x-2 transition-all"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
              <button
                id="mobile-book-btn"
                onClick={() => {
                  onBookNowClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-[#F27D26] text-black font-mono text-xs tracking-widest uppercase font-bold py-3 border-2 border-[#F27D26] hover:bg-white hover:border-white transition-all text-center"
              >
                Book Stay
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
