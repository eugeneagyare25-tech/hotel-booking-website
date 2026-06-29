import React, { useState } from 'react';
import { Calendar, Users, ChevronDown, Sparkles } from 'lucide-react';

interface BookingWidgetProps {
  onSearch: (checkIn: string, checkOut: string, guests: number) => void;
  loading: boolean;
}

export default function BookingWidget({ onSearch, loading }: BookingWidgetProps) {
  // Get tomorrow's date for check-in by default
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const defaultCheckIn = tomorrow.toISOString().split('T')[0];
  
  const dayAfterTomorrow = new Date(tomorrow);
  dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);
  const defaultCheckOut = dayAfterTomorrow.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(1);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(checkIn, checkOut, guests);
  };

  return (
    <div id="booking-widget-container" className="w-full max-w-5xl mx-auto px-4 z-20">
      <form
        id="booking-widget-form"
        className="bg-neutral-950 border-2 border-white/10 p-5 md:p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end shadow-2xl transition-all duration-300 hover:border-[#F27D26]"
        onSubmit={handleSubmit}
      >
        {/* Check In */}
        <div className="flex flex-col relative" id="widget-checkin-block">
          <label className="font-mono text-[10px] tracking-widest text-[#F27D26] uppercase mb-2 font-bold block">
            [ Check In ]
          </label>
          <div className="relative group">
            <input
              id="widget-input-checkin"
              type="date"
              value={checkIn}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => {
                setCheckIn(e.target.value);
                // Ensure check out is at least 1 day after check-in
                const selectedIn = new Date(e.target.value);
                const nextDay = new Date(selectedIn);
                nextDay.setDate(nextDay.getDate() + 1);
                const minOutStr = nextDay.toISOString().split('T')[0];
                if (new Date(checkOut) <= selectedIn) {
                  setCheckOut(minOutStr);
                }
              }}
              className="w-full bg-[#141414] border border-white/10 rounded-none py-3 pl-11 pr-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition-colors cursor-pointer"
              required
            />
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F27D26] pointer-events-none group-hover:scale-110 transition-transform" />
          </div>
        </div>

        {/* Check Out */}
        <div className="flex flex-col relative" id="widget-checkout-block">
          <label className="font-mono text-[10px] tracking-widest text-[#F27D26] uppercase mb-2 font-bold block">
            [ Check Out ]
          </label>
          <div className="relative group">
            <input
              id="widget-input-checkout"
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-[#141414] border border-white/10 rounded-none py-3 pl-11 pr-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition-colors cursor-pointer"
              required
            />
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F27D26] pointer-events-none group-hover:scale-110 transition-transform" />
          </div>
        </div>

        {/* Guests Selector */}
        <div className="flex flex-col relative" id="widget-guests-block">
          <label className="font-mono text-[10px] tracking-widest text-[#F27D26] uppercase mb-2 font-bold block">
            [ Guests count ]
          </label>
          <div className="relative">
            <button
              id="widget-btn-guests-dropdown"
              type="button"
              onClick={() => setShowGuestDropdown(!showGuestDropdown)}
              className="w-full bg-[#141414] border border-white/10 rounded-none py-3 pl-11 pr-10 text-xs font-mono text-white text-left focus:outline-none focus:border-[#F27D26] transition-colors flex items-center justify-between cursor-pointer"
            >
              <span>{guests} {guests === 1 ? 'Adult' : 'Guests'}</span>
              <ChevronDown className="w-4 h-4 text-neutral-400" />
            </button>
            <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F27D26] pointer-events-none" />

            {/* Guest Dropdown list */}
            {showGuestDropdown && (
              <div id="widget-guests-list" className="absolute left-0 right-0 mt-2 bg-neutral-950 border border-white/10 rounded-none shadow-2xl z-30 p-2 animate-fadeIn">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    id={`widget-guests-option-${num}`}
                    type="button"
                    onClick={() => {
                      setGuests(num);
                      setShowGuestDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-mono transition-all ${
                      guests === num
                        ? 'bg-[#F27D26] text-black font-bold'
                        : 'text-neutral-300 hover:bg-[#141414] hover:text-white'
                    }`}
                  >
                    {num} {num === 1 ? 'Adult' : 'Guests'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search Availability Button */}
        <button
          id="widget-btn-search"
          type="submit"
          disabled={loading}
          className="w-full bg-[#F27D26] hover:bg-white text-black font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-4 border-2 border-[#F27D26] hover:border-white transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center space-x-2"
        >
          {loading ? (
            <span className="flex items-center space-x-2">
              <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Checking...</span>
            </span>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Search Availability</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
