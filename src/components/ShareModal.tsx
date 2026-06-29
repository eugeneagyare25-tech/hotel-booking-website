import React, { useState } from 'react';
import { X, Copy, Check, Share2, MessageCircle, Mail } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Build the link containing the name
  const rawUrl = `${window.location.origin}${window.location.pathname}`;
  const shareUrl = `${rawUrl}?ref=Kwahu-Serenity-Lodge`;
  const shareMessage = `Discover the Majesty of Kwahu at Kwahu Serenity Lodge! Your luxurious escape amidst the breathtaking cliffs and rich heritage of Ghana's Eastern Region. Explore here: ${shareUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;
    window.open(url, '_blank');
  };

  const shareTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMessage)}`;
    window.open(url, '_blank');
  };

  const shareEmail = () => {
    const url = `mailto:?subject=${encodeURIComponent('Unveiling Kwahu Serenity Lodge')}&body=${encodeURIComponent(shareMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      id="share-modal-overlay"
      className="fixed inset-0 bg-neutral-950/95 backdrop-blur-md z-55 flex items-center justify-center p-4 animate-fadeIn"
      style={{ zIndex: 60 }}
    >
      <div
        id="share-modal-container"
        className="relative w-full max-w-md bg-neutral-950 border-2 border-[#1A1A1A] p-6 sm:p-8"
      >
        {/* Close Button */}
        <button
          id="btn-close-share"
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-[#F27D26] transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-none border border-[#F27D26]/20 bg-[#F27D26]/10 text-[#F27D26] mb-2">
            <Share2 className="w-5 h-5" />
          </div>
          <span className="block font-mono text-[10px] tracking-widest text-[#F27D26] uppercase font-bold">[ AMBASSADOR SHARE ]</span>
          <h3 className="font-serif text-xl sm:text-2xl text-white uppercase font-black">
            Share the Serenity
          </h3>
          <p className="font-sans text-xs text-neutral-400 max-w-xs mx-auto">
            Invite your friends and loved ones to discover the gorgeous sanctuary of Kwahu Serenity Lodge.
          </p>
        </div>

        {/* Share Link Preview Box */}
        <div className="space-y-4">
          <div className="bg-[#0A0A0A] border border-[#1A1A1A] p-4 text-left space-y-2">
            <span className="block text-[9px] uppercase tracking-wider text-neutral-500 font-mono font-bold">[ SHARABLE LINK WITH KWAHU SERENITY LODGE BRANDING ]</span>
            <div className="flex items-center justify-between gap-3 bg-black p-2.5 border border-white/5">
              <span className="font-mono text-xs text-neutral-300 break-all select-all font-medium truncate pr-2">
                {shareUrl}
              </span>
              <button
                id="btn-copy-app-link"
                onClick={handleCopy}
                className="flex-shrink-0 text-neutral-400 hover:text-[#F27D26] transition-colors"
                title="Copy Link"
              >
                {copied ? <Check className="w-4 h-4 text-[#F27D26]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quick Action Copy Button */}
          <button
            id="btn-copy-full-text"
            onClick={handleCopy}
            className="w-full bg-[#F27D26] hover:bg-white text-black font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-4 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>LINK COPIED!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>COPY SECURE APP LINK</span>
              </>
            )}
          </button>

          {/* Social Channels Row */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <button
              id="share-whatsapp-btn"
              onClick={shareWhatsApp}
              className="flex flex-col items-center justify-center p-3 border border-white/5 bg-[#0D0D0D] hover:bg-[#F27D26]/10 hover:border-[#F27D26]/30 transition-all text-neutral-400 hover:text-white group"
            >
              <MessageCircle className="w-5 h-5 mb-1 text-emerald-500 group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[9px] tracking-wider uppercase font-bold">WhatsApp</span>
            </button>

            <button
              id="share-twitter-btn"
              onClick={shareTwitter}
              className="flex flex-col items-center justify-center p-3 border border-white/5 bg-[#0D0D0D] hover:bg-[#F27D26]/10 hover:border-[#F27D26]/30 transition-all text-neutral-400 hover:text-white group"
            >
              <svg className="w-5 h-5 mb-1 text-neutral-200 group-hover:scale-110 transition-transform fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span className="font-mono text-[9px] tracking-wider uppercase font-bold">X / Twitter</span>
            </button>

            <button
              id="share-email-btn"
              onClick={shareEmail}
              className="flex flex-col items-center justify-center p-3 border border-white/5 bg-[#0D0D0D] hover:bg-[#F27D26]/10 hover:border-[#F27D26]/30 transition-all text-neutral-400 hover:text-white group"
            >
              <Mail className="w-5 h-5 mb-1 text-sky-400 group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[9px] tracking-wider uppercase font-bold">Email</span>
            </button>
          </div>
        </div>

        {/* Aesthetic footer detail */}
        <div className="mt-6 pt-4 border-t border-[#1A1A1A] text-center">
          <span className="font-mono text-[9px] text-neutral-600 tracking-widest uppercase">
            Kwahu Serenity Lodge • Ambassador Program
          </span>
        </div>
      </div>
    </div>
  );
}
