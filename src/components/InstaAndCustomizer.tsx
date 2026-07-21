import React, { useState } from 'react';
import { Instagram, ArrowUpRight, MessageCircle, Check, Sparkles, X } from 'lucide-react';

export default function InstaAndCustomizer() {
  const [showAccessModal, setShowAccessModal] = useState(false);
  const [phone, setPhone] = useState('');
  const [carClass, setCarClass] = useState('drift');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Scattered circular customer/hobbyist showcase bubbles
  const floatingBubbles = [
    // Left side bubbles
    {
      id: 'fb_1',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      className: 'absolute top-6 left-6 sm:left-12 w-16 h-16 sm:w-20 sm:h-20 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    },
    {
      id: 'fb_2',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      className: 'absolute bottom-16 left-4 sm:left-10 w-20 h-20 sm:w-24 sm:h-24 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    },
    {
      id: 'fb_3',
      img: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=150&q=80',
      className: 'absolute top-20 left-32 sm:left-48 w-14 h-14 sm:w-18 sm:h-18 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    },
    {
      id: 'fb_4',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      className: 'absolute bottom-4 left-24 sm:left-36 w-16 h-16 sm:w-20 sm:h-20 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    },

    // Right side bubbles
    {
      id: 'fb_5',
      img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
      className: 'absolute top-6 right-6 sm:right-12 w-18 h-18 sm:w-22 sm:h-22 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    },
    {
      id: 'fb_6',
      img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
      className: 'absolute top-24 right-32 sm:right-48 w-14 h-14 sm:w-16 sm:h-16 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    },
    {
      id: 'fb_7',
      img: 'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=150&q=80',
      className: 'absolute bottom-16 right-4 sm:right-10 w-22 h-22 sm:w-26 sm:h-26 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    },
    {
      id: 'fb_8',
      img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80',
      className: 'absolute bottom-4 right-20 sm:right-32 w-16 h-16 sm:w-18 sm:h-18 border-2 border-white/10 rounded-full object-cover shadow-lg hover:scale-110 transition duration-300'
    }
  ];

  const handleAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setShowAccessModal(false);
      setIsSubmitted(false);
      setPhone('');
    }, 2500);
  };

  return (
    <div className="w-full flex flex-col mt-20 border-t border-slate-100" id="insta-and-customizer-section">
      
      {/* 1. INSTAGRAM COMMUNITY HUB (Floating circular design) */}
      <section 
        className="w-full bg-black text-white py-24 px-4 relative overflow-hidden flex flex-col items-center justify-center min-h-[460px]"
        id="prc-instagram-banner"
      >
        {/* Scattered/Floating Circular portrait images - absolutely positioned (hidden on very small screens to keep layout pristine) */}
        <div className="absolute inset-0 pointer-events-auto hidden md:block">
          {floatingBubbles.map((bubble) => (
            <img 
              key={bubble.id}
              src={bubble.img} 
              alt="PRC community member" 
              className={bubble.className}
              referrerPolicy="no-referrer"
            />
          ))}
        </div>

        {/* Ambient Red Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-red-600/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Core Insta CTA Content */}
        <div className="relative z-10 flex flex-col items-center text-center gap-4 max-w-xl mx-auto">
          
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 py-1.5 px-3.5 rounded-full">
            <Instagram className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span className="text-[10px] font-black tracking-widest text-slate-300 uppercase">
              @164prccars
            </span>
          </div>

          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white uppercase flex flex-wrap items-center justify-center gap-x-3 gap-y-1 leading-none">
            <span>#PRC</span> <span className="text-slate-400 font-medium lowercase">on</span> 
            <span className="flex items-center gap-2 bg-gradient-to-r from-red-600 via-pink-600 to-yellow-500 bg-clip-text text-transparent italic">
              Insta
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed max-w-sm mt-1">
            Real drifts, real homes, all across India. Tag <strong className="text-white font-black">@164prccars</strong> and land on the wall.
          </p>

          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-4 bg-white hover:bg-slate-100 text-slate-950 text-xs font-black uppercase tracking-widest py-3.5 px-8 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 select-none"
            id="instagram-community-link"
          >
            <span>Find us</span>
            <ArrowUpRight className="w-4 h-4 text-slate-900" />
          </a>

        </div>

      </section>

      {/* 2. COMING SOON: BUILD YOUR OWN PRC CUSTOMIZER WIDGET */}
      <section 
        className="w-full bg-white py-20 px-4 sm:px-6 lg:px-8 flex justify-center border-t border-slate-100"
        id="build-your-own-customizer"
      >
        <div className="w-full max-w-4xl bg-slate-950 text-white rounded-[32px] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl border border-slate-900">
          
          {/* Subtle tech background circuitry visual grid */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black pointer-events-none" />
          <div className="absolute inset-0 bg-radial-at-t from-red-600/10 via-transparent to-transparent pointer-events-none" />

          {/* Core widget layout */}
          <div className="relative z-10 flex flex-col items-center gap-5 max-w-xl mx-auto">
            
            {/* Elegant tiny badge */}
            <span className="inline-flex items-center gap-1.5 bg-red-600/10 border border-red-500/20 text-red-500 font-black text-[9px] tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3 h-3 text-red-500" />
              COMING SOON
            </span>

            {/* Main title */}
            <h2 className="font-sans font-black text-3xl sm:text-4xl tracking-tighter uppercase text-white leading-none">
              BUILD YOUR OWN PRC
            </h2>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed max-w-md">
              Design a car that's one of a kind — choose the body, colour, wheels and decals. We're building the customiser now.
            </p>

            {/* Step badges path with inline visual connections */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4.5 text-[10px] font-black tracking-widest uppercase mt-2">
              <div className="bg-slate-900 border border-slate-800 text-white px-4 py-2 rounded-full shadow-inner">
                Body
              </div>
              <span className="text-slate-600 font-bold">→</span>
              <div className="bg-slate-900 border border-slate-800 text-white px-4 py-2 rounded-full shadow-inner">
                Colour
              </div>
              <span className="text-slate-600 font-bold">→</span>
              <div className="bg-slate-900 border border-slate-800 text-white px-4 py-2 rounded-full shadow-inner">
                Wheels
              </div>
              <span className="text-slate-600 font-bold">→</span>
              <div className="bg-slate-900 border border-slate-800 text-white px-4 py-2 rounded-full shadow-inner">
                Decals
              </div>
            </div>

            {/* Green WhatsApp Access button */}
            <button
              onClick={() => setShowAccessModal(true)}
              className="mt-6 bg-[#25D366] hover:bg-[#128C7E] text-white font-black text-xs sm:text-sm uppercase tracking-widest py-4 px-10 rounded-full shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer"
              id="get-early-access-button"
            >
              <MessageCircle className="w-4.5 h-4.5 fill-current" />
              <span>Get early access</span>
            </button>

            <span className="text-[10px] text-slate-500 font-semibold tracking-wide">
              We'll WhatsApp you the moment it's live.
            </span>

          </div>

        </div>
      </section>

      {/* COMPLIANT ROBUST EARLY ACCESS MODAL DIALOG */}
      {showAccessModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-900 w-full max-w-md rounded-3xl p-6 sm:p-8 relative text-white text-left shadow-2xl">
            
            <button 
              onClick={() => setShowAccessModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/5 transition"
              id="close-early-access-modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSubmitted ? (
              <form onSubmit={handleAccessSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-red-500 tracking-widest uppercase">VIP QUEUE RESERVATION</span>
                  <h3 className="font-sans font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                    RESERVE YOUR CUSTOM BUILD SLOT
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                    Be the first to design, test, and order your bespoke micro RC car on launch day. No payment required.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black tracking-wider text-slate-400 uppercase">
                    Select Your Build Focus
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCarClass('drift')}
                      className={`py-3 px-4 border rounded-xl text-xs font-black uppercase transition text-center ${
                        carClass === 'drift' 
                          ? 'border-red-600 bg-red-600/10 text-white' 
                          : 'border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      Desktop Drifter
                    </button>
                    <button
                      type="button"
                      onClick={() => setCarClass('crawler')}
                      className={`py-3 px-4 border rounded-xl text-xs font-black uppercase transition text-center ${
                        carClass === 'crawler' 
                          ? 'border-red-600 bg-red-600/10 text-white' 
                          : 'border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      Off-Road Crawler
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black tracking-wider text-slate-400 uppercase">
                    WhatsApp Number (for dispatch alert)
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-red-600 font-bold"
                    id="early-access-phone-input"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#25D366] hover:bg-[#128C7E] text-white font-black text-xs sm:text-sm uppercase tracking-widest py-4 px-6 rounded-xl flex items-center justify-center gap-2 select-none cursor-pointer"
                  id="submit-early-access"
                >
                  <Check className="w-4 h-4 text-white font-extrabold" />
                  <span>Reserve Slot Now</span>
                </button>
              </form>
            ) : (
              <div className="py-12 flex flex-col items-center gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-sans font-black text-lg text-white uppercase">Slot Confirmed!</h4>
                  <p className="text-xs text-slate-400 font-medium">
                    You're officially on the VIP list. We'll WhatsApp your personal custom slot number soon!
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
