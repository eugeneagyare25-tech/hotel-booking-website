import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Compass, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { ChatMessage } from '../types';

export default function ConciergeChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'concierge',
      text: "Akwaaba! (Welcome!) I am Kofi, your digital Senior AI Concierge here at the majestic **Kwahu Serenity Lodge**. \n\nMepa wo kyɛw, how may I assist you in crafting your perfect escape? I can recommend our cliffside suites, describe our gourmet Ghanaian-fusion menu, detail our paragliding tours, or help look up your booking!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: "Suggest a suite", text: "What is your recommended suite for a romantic couple getaway?" },
    { label: "Obuo Dining menu", text: "Tell me about your restaurant and what's on the menu at Obuo." },
    { label: "Paragliding advice", text: "How can I book paragliding, and when is the best time to fly in Kwahu?" },
    { label: "Check-in instructions", text: "What are your check-in times and is there helipad pickup available?" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });

      if (!response.ok) {
        throw new Error('Failed to reach Kofi');
      }

      const data = await response.json();

      const kofiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'concierge',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, kofiMsg]);
    } catch (err) {
      // Fallback message
      const kofiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'concierge',
        text: "Mepa wo kyɛw (Please), I am experiencing a small connection delay on the cliffs. But rest assured, our suites are ready for you. Would you like to use our booking search panel above to see what is open?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, kofiMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        id="floating-chat-button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-[#F27D26] hover:bg-white text-black hover:text-black p-4 rounded-none border-2 border-black shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center cursor-pointer group"
        aria-label="Chat with Kofi"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-neutral-950 text-[#F27D26] text-[9px] font-black w-4 h-4 flex items-center justify-center border border-[#F27D26]">
              1
            </span>
          </div>
        )}
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-mono text-xs uppercase tracking-widest font-bold whitespace-nowrap hidden sm:inline-block">
          Chat with Kofi
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          id="concierge-chat-window"
          className="fixed bottom-24 right-6 w-[90vw] sm:w-[450px] h-[550px] bg-neutral-950 border-2 border-white/10 rounded-none shadow-2xl z-40 flex flex-col overflow-hidden animate-slideUp"
        >
          {/* Header */}
          <div className="bg-[#141414] border-b-2 border-white/5 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Kofi Avatar */}
              <div className="relative">
                <div className="w-10 h-10 rounded-none bg-[#F27D26] flex items-center justify-center font-serif text-black font-black text-lg">
                  K
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-none border border-neutral-950" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-extrabold text-white uppercase tracking-tight">Kofi</h4>
                <div className="flex items-center space-x-1">
                  <Compass className="w-3 h-3 text-[#F27D26]" />
                  <span className="font-mono text-[10px] text-[#F27D26] tracking-wider uppercase font-bold">Concierge AI</span>
                </div>
              </div>
            </div>
            
            {/* Online Badge */}
            <div className="flex items-center space-x-2 bg-neutral-950 px-3 py-1 rounded-none border border-white/5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#F27D26] font-bold">Online</span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0A0A0A]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-none p-3.5 text-xs sm:text-sm font-sans leading-relaxed whitespace-pre-wrap shadow-md border ${
                    msg.sender === 'user'
                      ? 'bg-[#F27D26] text-black border-[#F27D26] font-medium'
                      : 'bg-[#141414] text-neutral-200 border-white/5 font-medium'
                  }`}
                >
                  {/* Process very simple markdown bold tags */}
                  {msg.text.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className={msg.sender === 'user' ? 'text-black font-extrabold' : 'text-[#F27D26] font-extrabold'}>{part}</strong> : part)}
                </div>
                <span className="text-[9px] text-neutral-500 font-mono mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex items-center space-x-2 bg-[#141414] border border-white/5 rounded-none p-3.5 w-24">
                <div className="w-2 h-2 bg-[#F27D26] rounded-none animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-[#F27D26] rounded-none animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-[#F27D26] rounded-none animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions block (visible when no loading) */}
          {!loading && (
            <div className="px-4 pb-3 pt-2 bg-neutral-950 border-t border-white/5 overflow-x-auto whitespace-nowrap flex space-x-2 scrollbar-none animate-fadeIn" id="chat-quick-suggestions">
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(p.text)}
                  className="inline-flex items-center space-x-1 bg-[#141414] hover:bg-neutral-900 hover:border-[#F27D26]/40 text-neutral-300 hover:text-white border border-white/5 rounded-none px-3.5 py-1.5 text-[10px] font-mono transition-all cursor-pointer"
                >
                  <HelpCircle className="w-3 h-3 text-[#F27D26]" />
                  <span>[ {p.label} ]</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              ))}
            </div>
          )}

          {/* Form Input */}
          <form
            id="chat-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="p-3 bg-[#141414] border-t border-white/5 flex items-center space-x-2"
          >
            <input
              id="chat-input-field"
              type="text"
              placeholder="Ask Kofi..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-neutral-950 border border-white/10 rounded-none py-2.5 px-4 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition-colors"
              disabled={loading}
              required
            />
            <button
              id="chat-send-btn"
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-[#F27D26] hover:bg-white text-black disabled:bg-neutral-800 disabled:text-neutral-500 p-2.5 rounded-none border border-[#F27D26] hover:border-white transition-all flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
