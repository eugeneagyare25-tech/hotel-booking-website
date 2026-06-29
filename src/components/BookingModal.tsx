import React, { useState, useEffect } from 'react';
import { Lodge, Booking } from '../types';
import { X, Calendar, Users, Mail, User, ShieldCheck, Ticket, Download, CheckCircle2, Copy, Check } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedLodge: Lodge | null;
  lodgesList: Lodge[];
  initialCheckIn: string;
  initialCheckOut: string;
  initialGuests: number;
  initialBookingConfirmation?: Booking | null;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedLodge,
  lodgesList,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  initialBookingConfirmation
}: BookingModalProps) {
  // Local state
  const [lodgeId, setLodgeId] = useState('');
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guestsCount, setGuestsCount] = useState(initialGuests);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingConfirmation, setBookingConfirmation] = useState<Booking | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync state with props when modal opens or selections change
  useEffect(() => {
    if (isOpen) {
      if (initialBookingConfirmation) {
        setBookingConfirmation(initialBookingConfirmation);
        setLodgeId(initialBookingConfirmation.lodgeId);
        setCheckIn(initialBookingConfirmation.checkIn);
        setCheckOut(initialBookingConfirmation.checkOut);
        setGuestsCount(initialBookingConfirmation.guestsCount);
        setGuestName(initialBookingConfirmation.guestName);
        setGuestEmail(initialBookingConfirmation.guestEmail);
      } else {
        setLodgeId(selectedLodge?.id || lodgesList[0]?.id || '');
        setCheckIn(initialCheckIn);
        setCheckOut(initialCheckOut);
        setGuestsCount(initialGuests);
        setGuestName('');
        setGuestEmail('');
        setBookingConfirmation(null);
      }
      setError(null);
    }
  }, [isOpen, selectedLodge, initialCheckIn, initialCheckOut, initialGuests, lodgesList, initialBookingConfirmation]);

  const handleCopyLink = () => {
    if (!bookingConfirmation) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}?booking=${bookingConfirmation.confirmationCode}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  const currentLodge = lodgesList.find(l => l.id === lodgeId) || selectedLodge;

  // Calculate stays length
  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 1;
    const diff = end.getTime() - start.getTime();
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
  };

  const nights = calculateNights();
  const basePricePerNight = currentLodge?.pricePerNight || 0;
  const totalPrice = basePricePerNight * nights;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/booking/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lodgeId,
          checkIn,
          checkOut,
          guestsCount,
          guestName,
          guestEmail
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to complete booking. Please choose other dates.');
      }

      setBookingConfirmation(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred during booking.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!bookingConfirmation) return;

    try {
      // Create new jsPDF instance (a4 size, portrait, mm)
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Colors
      const primaryColor = [242, 125, 38]; // #F27D26 (RGB)
      const darkColor = [26, 26, 26]; // #1A1A1A (RGB)
      const whiteColor = [255, 255, 255];
      const neutralDark = [10, 10, 10]; // #0A0A0A (RGB)

      // Page dimensions
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Draw background (dark, rich background)
      doc.setFillColor(neutralDark[0], neutralDark[1], neutralDark[2]);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');

      // Draw outer margin border
      doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setLineWidth(1.5);
      doc.rect(10, 10, pageWidth - 20, pageHeight - 20, 'D');

      // Top Header Block (Orange accent bar)
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(15, 15, pageWidth - 30, 32, 'F');

      // Header Text (Black text on orange banner)
      doc.setTextColor(0, 0, 0); 
      doc.setFont('times', 'bold');
      doc.setFontSize(22);
      doc.text('KWAHU SERENITY LODGE', 22, 27);

      doc.setFont('courier', 'bold');
      doc.setFontSize(10);
      doc.text('BESPOKE CLIFFSIDE OASIS • KWAHU, GHANA', 22, 34);

      // Voucher Confirmation Badge
      doc.setFillColor(0, 0, 0); // Black badge
      doc.rect(pageWidth - 75, 22, 53, 16, 'F');
      
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('courier', 'bold');
      doc.setFontSize(8);
      doc.text('CONFIRMATION CODE', pageWidth - 70, 27);
      
      doc.setFontSize(12);
      doc.text(bookingConfirmation.confirmationCode, pageWidth - 70, 34);

      // Welcome/Stay Confirmed subtitle
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('courier', 'bold');
      doc.setFontSize(10);
      doc.text('[ AKWAABA! STAY CONFIRMED ]', 20, 60);

      doc.setTextColor(whiteColor[0], whiteColor[1], whiteColor[2]);
      doc.setFont('times', 'bold');
      doc.setFontSize(26);
      doc.text('LUXURY AWAITS.', 20, 70);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(180, 180, 180);
      doc.text(
        'A gorgeous room voucher has been registered on our servers. We are preparation-ready',
        20,
        78
      );
      doc.text(
        'for your arrival on the breathtaking cliffs of Kwahu, Ghana.',
        20,
        83
      );

      // Main details box
      doc.setFillColor(20, 20, 20); // very dark grey card
      doc.setDrawColor(40, 40, 40);
      doc.setLineWidth(0.5);
      doc.rect(20, 95, pageWidth - 40, 105, 'FD');

      // Card Header
      doc.setFillColor(30, 30, 30);
      doc.rect(20, 95, pageWidth - 40, 12, 'F');
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('[ SANCTUARY RESERVATION DETAILS ]', 26, 103);

      // Details grid coordinates (y offsets)
      let y = 122;
      const labelX = 26;
      const valueX = 72;

      // Guest Details
      doc.setTextColor(130, 130, 130);
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('LEAD GUEST:', labelX, y);
      doc.setTextColor(whiteColor[0], whiteColor[1], whiteColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(bookingConfirmation.guestName, valueX, y);

      y += 12;
      doc.setTextColor(130, 130, 130);
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('GUEST EMAIL:', labelX, y);
      doc.setTextColor(whiteColor[0], whiteColor[1], whiteColor[2]);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.text(bookingConfirmation.guestEmail, valueX, y);

      y += 12;
      doc.setTextColor(130, 130, 130);
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('GUEST COUNT:', labelX, y);
      doc.setTextColor(whiteColor[0], whiteColor[1], whiteColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(`${bookingConfirmation.guestsCount} Adult(s)`, valueX, y);

      y += 12;
      doc.setTextColor(130, 130, 130);
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('SUITE NAME:', labelX, y);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('times', 'bold');
      doc.setFontSize(12);
      doc.text(bookingConfirmation.lodgeName.toUpperCase(), valueX, y);

      y += 12;
      doc.setTextColor(130, 130, 130);
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('CHECK IN:', labelX, y);
      doc.setTextColor(whiteColor[0], whiteColor[1], whiteColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(bookingConfirmation.checkIn, valueX, y);

      y += 12;
      doc.setTextColor(130, 130, 130);
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('CHECK OUT:', labelX, y);
      doc.setTextColor(whiteColor[0], whiteColor[1], whiteColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(bookingConfirmation.checkOut, valueX, y);

      // Pricing box inside main card
      doc.setFillColor(30, 30, 30);
      doc.rect(20, 180, pageWidth - 40, 20, 'F');

      doc.setTextColor(150, 150, 150);
      doc.setFont('courier', 'bold');
      doc.setFontSize(8);
      doc.text(`[ ${nights} NIGHT(S) AT $${basePricePerNight}/NIGHT ]`, 26, 192);

      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('times', 'bold');
      doc.setFontSize(18);
      doc.text(`$${bookingConfirmation.totalPrice}`, pageWidth - 55, 193);

      // Fine print under details
      doc.setTextColor(100, 100, 100);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(
        'Includes in-room butler service, breakfast buffet at Obuo Cliffside, and helipad reception coordination.',
        20,
        215
      );
      doc.text(
        'This voucher acts as local in-memory confirmation. Real credit-card processing was simulated.',
        20,
        220
      );

      // Draw a line
      doc.setDrawColor(30, 30, 30);
      doc.setLineWidth(0.5);
      doc.line(20, 235, pageWidth - 20, 235);

      // Footer brand elements
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('courier', 'bold');
      doc.setFontSize(10);
      doc.text('[ KWAHU SERENITY LODGE ]', 20, 250);

      doc.setTextColor(80, 80, 80);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text('Coordinates: 6.5912° N, 0.7610° W', 20, 256);
      doc.text('Web: kwahuserenity.com • Direct Front Desk: +233 50 394 4555', 20, 261);

      // Save document
      const filename = `KSL-Voucher-${bookingConfirmation.confirmationCode}.pdf`;
      doc.save(filename);
    } catch (err: any) {
      console.error('Error creating PDF:', err);
      // Fallback to simple printing if jspdf fails for any reason
      window.print();
    }
  };

  return (
    <div id="booking-modal-overlay" className="fixed inset-0 bg-neutral-950/98 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      {/* Modal Card */}
      <div
        id="booking-modal-card"
        className="bg-neutral-900 border-2 border-white/10 rounded-none max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-2xl relative my-8"
      >
        {/* Close Button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors p-1.5 bg-neutral-950/80 rounded-none border border-white/10 z-10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {bookingConfirmation ? (
          /* CONFIRMATION / VOUCHER PANEL */
          <div id="booking-confirmation-panel" className="md:col-span-12 p-6 sm:p-12 text-center flex flex-col items-center justify-center space-y-6">
            <div className="p-4 bg-green-500/10 border-2 border-green-500/20 text-green-400 rounded-none animate-scaleUp">
              <CheckCircle2 className="w-16 h-16" />
            </div>
            
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#F27D26] mb-1.5 block font-bold">[ AKWAABA! STAY CONFIRMED ]</span>
              <h3 className="font-serif text-3xl sm:text-4xl text-white font-black uppercase tracking-tighter mb-1">
                LUXURY AWAITS.
              </h3>
              <p className="font-sans text-xs text-neutral-400 max-w-md mx-auto font-medium">
                A gorgeous room voucher receipt has been registered. We are preparing for your arrival on the breathtaking cliffs of Kwahu.
              </p>
            </div>

            {/* Beautiful Printed Voucher */}
            <div className="w-full max-w-xl bg-neutral-950 border-2 border-[#F27D26] rounded-none overflow-hidden text-left shadow-2xl relative">
              {/* Voucher Top Header */}
              <div className="bg-[#F27D26] text-black p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-[#F27D26]">
                <div>
                  <h4 className="font-serif text-xl uppercase tracking-widest font-black">KWAHU SERENITY LODGE</h4>
                  <span className="block text-[9px] uppercase tracking-widest font-mono font-bold">Bespoke Cliffside Oasis • Ghana</span>
                </div>
                <div className="mt-3 sm:mt-0 bg-black text-[#F27D26] border border-black rounded-none px-4 py-1.5 font-mono text-xs tracking-widest font-bold flex items-center space-x-1.5">
                  <Ticket className="w-3.5 h-3.5" />
                  <span>{bookingConfirmation.confirmationCode}</span>
                </div>
              </div>

              {/* Voucher Main Content */}
              <div className="p-6 sm:p-8 space-y-6 text-neutral-300 font-sans text-xs">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
                  <div>
                    <span className="block text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">[ Lead Guest ]</span>
                    <strong className="text-white text-sm block mt-0.5">{bookingConfirmation.guestName}</strong>
                  </div>
                  <div>
                    <span className="block text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">[ Guest Email ]</span>
                    <strong className="text-white text-sm block mt-0.5 truncate">{bookingConfirmation.guestEmail}</strong>
                  </div>
                  <div>
                    <span className="block text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">[ Guests Count ]</span>
                    <strong className="text-white text-sm block mt-0.5">{bookingConfirmation.guestsCount} Adult(s)</strong>
                  </div>
                  <div>
                    <span className="block text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">[ Sanctuary Suite ]</span>
                    <strong className="text-[#F27D26] text-sm block mt-0.5 font-bold uppercase">{bookingConfirmation.lodgeName}</strong>
                  </div>
                  <div>
                    <span className="block text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">[ Check In ]</span>
                    <strong className="text-white text-sm block mt-0.5">{bookingConfirmation.checkIn}</strong>
                  </div>
                  <div>
                    <span className="block text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">[ Check Out ]</span>
                    <strong className="text-white text-sm block mt-0.5">{bookingConfirmation.checkOut}</strong>
                  </div>
                </div>

                {/* Voucher Total Breakdowns */}
                <div className="border-t border-white/5 pt-6 flex justify-between items-center bg-neutral-900/30 -mx-6 -mb-6 p-6">
                  <div>
                    <span className="block text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">[ Price Details ]</span>
                    <span className="text-xs text-neutral-400 font-sans block mt-0.5 font-medium">{nights} Night(s) at ${basePricePerNight}/night</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[#F27D26] font-serif text-2xl font-black">${bookingConfirmation.totalPrice}</span>
                    <span className="text-[9px] text-green-400 font-mono tracking-widest uppercase flex items-center space-x-1 justify-end mt-0.5 font-bold">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Paid In-Memory</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Share Link Box */}
            <div className="w-full max-w-xl bg-neutral-950 border-2 border-white/5 p-4 rounded-none flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
              <div className="text-left w-full sm:w-auto">
                <span className="block text-[9px] uppercase tracking-wider text-neutral-500 font-mono font-bold">[ SHAREABLE VOUCHER LINK ]</span>
                <span className="text-xs text-neutral-300 font-mono break-all font-medium select-all">
                  {window.location.origin}{window.location.pathname}?booking={bookingConfirmation.confirmationCode}
                </span>
              </div>
              <button
                id="btn-copy-share-link"
                onClick={handleCopyLink}
                className="w-full sm:w-auto flex-shrink-0 bg-[#F27D26]/10 hover:bg-[#F27D26] text-[#F27D26] hover:text-black border border-[#F27D26]/20 hover:border-[#F27D26] font-mono text-[10px] tracking-widest uppercase font-bold py-2.5 px-4 rounded-none transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY LINK</span>
                  </>
                )}
              </button>
            </div>

            {/* Print/Exit buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
              <button
                id="btn-voucher-print"
                onClick={handleDownloadPDF}
                className="bg-neutral-950 border-2 border-[#1A1A1A] hover:border-[#F27D26] text-white hover:text-[#F27D26] font-mono text-xs tracking-widest uppercase font-bold py-3 px-6 rounded-none transition-all flex items-center space-x-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Voucher</span>
              </button>
              <button
                id="btn-voucher-close"
                onClick={onClose}
                className="bg-[#F27D26] hover:bg-white text-black font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-8 rounded-none border-2 border-[#F27D26] hover:border-white transition-all cursor-pointer shadow-lg"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* FORM SUBMISSION GRID PANEL */
          <>
            {/* Left Side: Summary Panel (4 cols) */}
            <div className="md:col-span-5 bg-neutral-950 p-6 sm:p-8 flex flex-col justify-between border-r-2 border-white/5" id="modal-summary-panel">
              <div>
                <span className="font-mono text-[9px] uppercase text-[#F27D26] tracking-[0.25em] block mb-2 font-bold">[ STAY SUMMARY ]</span>
                <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter mb-6">REVIEW SANCTUARY</h3>

                {currentLodge ? (
                  <div className="space-y-6" id="selected-lodge-details">
                    <div className="aspect-video overflow-hidden rounded-none border-2 border-white/10 relative">
                      <img src={currentLodge.imageUrl} alt={currentLodge.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <h4 className="font-serif text-lg text-white font-extrabold uppercase tracking-tight">{currentLodge.name}</h4>
                      <p className="font-sans text-xs text-neutral-400 mt-1 line-clamp-3 leading-relaxed font-medium">
                        {currentLodge.description}
                      </p>
                    </div>

                    {/* Stay Stats */}
                    <div className="border-t border-white/5 pt-4 space-y-3 font-mono text-xs text-neutral-300">
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500 font-bold">[ Suite Size ]</span>
                        <span className="font-sans font-bold">{currentLodge.size}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500 font-bold">[ Rate / Night ]</span>
                        <span className="font-bold text-[#F27D26]">${basePricePerNight}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500 font-bold">[ Duration ]</span>
                        <span className="font-sans font-bold">{nights} Night(s)</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-neutral-500 text-xs font-mono font-bold">
                    [ SELECT A LODGE FROM CATALOG ]
                  </div>
                )}
              </div>

              {/* Price Block */}
              <div className="border-t border-white/5 pt-6 mt-8">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider font-bold">[ TOTAL COST ]</span>
                  <span className="font-serif text-3xl text-[#F27D26] font-black">${totalPrice}</span>
                </div>
                <span className="block text-[10px] text-neutral-500 font-sans leading-relaxed font-medium">
                  Includes in-room butler service, breakfast buffet at Obuo Cliffside, and helipad reception coordination.
                </span>
              </div>
            </div>

            {/* Right Side: Form Panel (7 cols) */}
            <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between" id="modal-form-panel">
              <div>
                <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter mb-2">GUEST INFORMATION</h3>
                <p className="font-sans text-xs text-neutral-400 mb-8 leading-relaxed font-medium">
                  Mepa wo kyɛw, provide your contact details to complete the booking. No real credit card is required — this application simulates real booking registrations on our server.
                </p>

                {error && (
                  <div className="bg-red-500/10 border-2 border-red-500/20 text-red-400 p-4 rounded-none mb-6 text-xs font-sans flex items-center space-x-2.5 animate-fadeIn">
                    <X className="w-4 h-4 flex-shrink-0" />
                    <span className="font-semibold">{error}</span>
                  </div>
                )}

                <form id="modal-checkout-form" onSubmit={handleBookingSubmit} className="space-y-5">
                  {/* Select Lodge Suite Dropdown */}
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-1.5 font-bold">[ SELECT SUITE ]</label>
                    <select
                      id="modal-select-suite"
                      value={lodgeId}
                      onChange={(e) => setLodgeId(e.target.value)}
                      className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] cursor-pointer"
                      required
                    >
                      {lodgesList.map((lodge) => (
                        <option key={lodge.id} value={lodge.id}>
                          {lodge.name} (${lodge.pricePerNight}/night)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates Check In / Out */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-1.5 font-bold">[ CHECK IN ]</label>
                      <div className="relative">
                        <input
                          id="modal-input-checkin"
                          type="date"
                          value={checkIn}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full bg-neutral-950 border border-white/10 rounded-none py-2.5 px-3 pl-9 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26]"
                          required
                        />
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#F27D26] pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-1.5 font-bold">[ CHECK OUT ]</label>
                      <div className="relative">
                        <input
                          id="modal-input-checkout"
                          type="date"
                          value={checkOut}
                          min={checkIn}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full bg-neutral-950 border border-white/10 rounded-none py-2.5 px-3 pl-9 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26]"
                          required
                        />
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#F27D26] pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Guests Select input */}
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-1.5 font-bold">[ GUESTS COUNT ]</label>
                    <div className="relative">
                      <select
                        id="modal-select-guests"
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                        className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] cursor-pointer"
                        required
                      >
                        {[1, 2, 3, 4].map(num => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Adult' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      <Users className="absolute right-8 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#F27D26] pointer-events-none" />
                    </div>
                  </div>

                  {/* Guest details fields */}
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-1.5 font-bold">[ YOUR FULL NAME ]</label>
                    <div className="relative">
                      <input
                        id="modal-guest-name"
                        type="text"
                        placeholder="e.g. Kwame Boakye"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] placeholder:text-neutral-700"
                        required
                      />
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#F27D26] pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-1.5 font-bold">[ YOUR EMAIL ADDRESS ]</label>
                    <div className="relative">
                      <input
                        id="modal-guest-email"
                        type="email"
                        placeholder="e.g. kwame@example.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] placeholder:text-neutral-700"
                        required
                      />
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#F27D26] pointer-events-none" />
                    </div>
                  </div>

                  <button
                    id="btn-modal-submit"
                    type="submit"
                    disabled={loading || !currentLodge}
                    className="w-full bg-[#F27D26] hover:bg-white text-black disabled:bg-[#F27D26]/50 font-mono text-xs tracking-widest uppercase font-bold py-4 rounded-none border-2 border-[#F27D26] hover:border-white transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <span className="flex items-center space-x-2">
                        <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>CONFIRMING RESERVATION...</span>
                      </span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>CONFIRM SANCTUARY RESERVATION</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
