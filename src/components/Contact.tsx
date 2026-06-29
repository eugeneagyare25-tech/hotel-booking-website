import React, { useState } from 'react';
import { Mail, Phone, MapPin, Compass, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });

      if (!res.ok) {
        throw new Error('Failed to submit message. Please try again.');
      }

      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] text-white relative border-b-2 border-[#1A1A1A]">
      {/* Background watermark text for high impact typography styling */}
      <div className="absolute top-10 left-10 opacity-3 pointer-events-none select-none z-0 hidden lg:block">
        <span className="text-[180px] font-black tracking-tighter leading-none text-white/5 uppercase font-serif">
          SNC
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-[#F27D26] uppercase block mb-3 font-bold">
            [ 06 — Honored Greetings ]
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-white font-black mb-5 tracking-tighter uppercase leading-none">
            GUEST RELATIONS.
          </h2>
          <div className="h-[2px] w-24 bg-[#F27D26] mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed font-medium">
            Whether arranging customized dietary options, coordinating helicopter drop-offs from Accra, or requesting a personalized honeymoon suite arrangement, our team is at your complete command.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-content">
          {/* Info Side Panel */}
          <div className="lg:col-span-5 space-y-8" id="contact-info-panel">
            <div className="bg-[#141414] border-2 border-white/5 rounded-none p-6 sm:p-8 space-y-6">
              <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter mb-4">THE HEADQUARTERS</h3>
              
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-[#F27D26]/10 border border-[#F27D26]/20 rounded-none mt-1">
                  <MapPin className="w-5 h-5 text-[#F27D26]" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-neutral-400 font-bold">[ Location ]</span>
                  <p className="font-sans text-sm text-neutral-200 mt-0.5 leading-relaxed font-medium">
                    Bepease Escarpment, Mt. Odweanoma Ridge,<br />
                    Kwahu, Eastern Region, Ghana
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-[#F27D26]/10 border border-[#F27D26]/20 rounded-none mt-1">
                  <Compass className="w-5 h-5 text-[#F27D26]" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-neutral-400 font-bold">[ Coordinates ]</span>
                  <p className="font-mono text-sm text-[#F27D26] font-bold mt-0.5 tracking-wider">
                    6.5912° N, 0.7610° W
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-[#F27D26]/10 border border-[#F27D26]/20 rounded-none mt-1">
                  <Phone className="w-5 h-5 text-[#F27D26]" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-neutral-400 font-bold">[ Direct Front Desk ]</span>
                  <a href="tel:+233503944555" className="block font-sans text-sm text-neutral-200 mt-0.5 hover:text-[#F27D26] transition-colors font-medium">
                    +233 50 394 4555
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-[#F27D26]/10 border border-[#F27D26]/20 rounded-none mt-1">
                  <Mail className="w-5 h-5 text-[#F27D26]" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-neutral-400 font-bold">[ Guest Relations 1 ]</span>
                  <a href="mailto:concierge@kwahuserenity.com" className="block font-sans text-sm text-neutral-200 mt-0.5 hover:text-[#F27D26] transition-colors font-medium">
                    concierge@kwahuserenity.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] border-2 border-[#1A1A1A] p-6 rounded-none">
              <h4 className="font-mono text-xs text-[#F27D26] mb-3 font-bold uppercase tracking-wider">[ TRADITIONAL GREETING ]</h4>
              <p className="font-sans text-xs text-neutral-300 leading-relaxed italic font-medium">
                "Wo ba be be ba a, na wo beba Kwahu." (If you come to settle or rest, you will surely choose Kwahu for its tranquility and grand elevation.)
              </p>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="lg:col-span-7 bg-[#141414] border-2 border-white/5 rounded-none p-6 sm:p-10 shadow-2xl" id="contact-form-panel">
            {success ? (
              <div id="contact-success-card" className="text-center py-12 animate-fadeIn">
                <div className="inline-flex p-3 bg-green-500/10 border border-green-500/20 rounded-none text-green-400 mb-4">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter mb-2">MEDAASE (THANK YOU)!</h3>
                <p className="font-sans text-sm text-neutral-300 max-w-md mx-auto leading-relaxed font-medium">
                  Your communication has been securely logged at Kwahu Serenity Lodge. Our director of guest experiences will personally respond to your request within the next 4 hours.
                </p>
                <button
                  id="btn-contact-reset"
                  onClick={() => setSuccess(false)}
                  className="mt-8 bg-neutral-950 border-2 border-[#1A1A1A] hover:border-[#F27D26] text-[#F27D26] font-mono text-xs tracking-widest uppercase font-bold py-3 px-6 rounded-none transition-all cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form id="contact-inquiry-form" onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif text-2xl text-white font-black uppercase tracking-tighter mb-6">SEND AN INQUIRY.</h3>

                {error && (
                  <div className="bg-red-500/10 border-2 border-red-500/20 rounded-none p-4 flex items-center space-x-3 text-red-400" id="contact-error-bar">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="font-sans text-xs font-semibold">{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-2 font-bold">[ Your Name ]</label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-2 font-bold">[ Email Address ]</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-2 font-bold">[ Subject / Inquiry Type ]</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. Helicopter Pick-up, Dietary Request, Honeymoon Special"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition-colors placeholder:text-neutral-700"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-widest text-[#F27D26] mb-2 font-bold">[ Detailed Message ]</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-neutral-950 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition-colors resize-none"
                    required
                  />
                </div>

                <button
                  id="btn-contact-submit"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#F27D26] hover:bg-white text-black font-mono text-xs tracking-widest uppercase font-bold py-4 rounded-none border-2 border-[#F27D26] hover:border-white transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>TRANSMITTING MESSAGE...</span>
                    </span>
                  ) : (
                    <span>TRANSMIT MESSAGE</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
