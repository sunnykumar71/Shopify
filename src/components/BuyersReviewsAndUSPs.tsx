import React, { useRef, useState, useEffect } from 'react';
import { ShieldCheck, Warehouse, MessageCircle, Banknote, ArrowRight } from 'lucide-react';

interface TestimonialCard {
  id: string;
  quote: string;
  author: string;
  location: string;
  imageUrl: string;
}

export default function BuyersReviewsAndUSPs({
  setCurrentView
}: {
  setCurrentView: (view: string) => void;
}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const testimonials: TestimonialCard[] = [
    {
      id: 'buyer_1',
      quote: "“Hallway became his racetrack from day one.”",
      author: "ARJUN K.",
      location: "BANGALORE",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 'buyer_2',
      quote: "“Box is so neat, didn't even need wrapping paper.”",
      author: "ROHAN S.",
      location: "PUNE",
      imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 'buyer_3',
      quote: "“Tiny car, real weight — feels properly premium.”",
      author: "VIVAAN M.",
      location: "MUMBAI",
      imageUrl: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 'buyer_4',
      quote: "“USB-C charge in 30 min, runs longer than my phone.”",
      author: "ARYAN T.",
      location: "HYDERABAD",
      imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 'buyer_5',
      quote: "“Wheels actually slide on marble. Real drift, not toy drift.”",
      author: "ADITYA P.",
      location: "BANGALORE",
      imageUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 'buyer_6',
      quote: "“Decals are crisp, BMW grille is bang on.”",
      author: "ISHAAN R.",
      location: "DELHI NCR",
      imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 'buyer_7',
      quote: "“COD pe trust kiya — paid cash, all clean.”",
      author: "KARAN N.",
      location: "CHENNAI",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 'buyer_8',
      quote: "“Son dropped it off the table. Not a single scratch.”",
      author: "YASH V.",
      location: "AHMEDABAD",
      imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80"
    }
  ];

  // Auto-scroll logic
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let intervalId: NodeJS.Timeout;
    const startAutoScroll = () => {
      intervalId = setInterval(() => {
        if (isDragging) return;
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        if (container.scrollLeft >= maxScrollLeft - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: 280, behavior: 'smooth' });
        }
      }, 4000);
    };

    startAutoScroll();
    return () => clearInterval(intervalId);
  }, [isDragging]);

  // Mouse Drag Scrolling Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    setIsDragging(true);
    setStartX(e.pageX - container.offsetLeft);
    setScrollLeft(container.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const container = scrollContainerRef.current;
    if (!container) return;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed modifier
    container.scrollLeft = scrollLeft - walk;
  };

  const handleButtonClick = () => {
    setCurrentView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full flex flex-col gap-20 py-20 bg-slate-50/50 border-t border-slate-100" id="buyers-section-root">
      
      {/* TESTIMONIALS SLIDER SECTION */}
      <div className="w-full flex flex-col gap-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-2.5">
          <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-red-600 uppercase">
            REAL BUYERS • REAL CARS
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 uppercase leading-tight">
            What <span className="text-red-600 italic">buyers actually</span> say.
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg font-medium">
            Unedited photos. Honest one-liners. Drag to browse — or just let it auto-scroll.
          </p>
        </div>

        {/* Horizontal Drag-to-Browse Scroll Wrapper */}
        <div 
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={`flex gap-6 overflow-x-auto pb-6 pt-2 px-1 scrollbar-none select-none cursor-grab active:cursor-grabbing snap-x snap-mandatory`}
          style={{ scrollBehavior: isDragging ? 'auto' : 'smooth' }}
          id="buyers-carousel"
        >
          {testimonials.map((card) => (
            <div
              key={card.id}
              className="snap-start shrink-0 w-[240px] sm:w-[280px] aspect-[3/4] rounded-[24px] overflow-hidden bg-slate-900 border border-slate-200/60 shadow-md relative group/card transition-all duration-300 hover:shadow-xl hover:border-red-600/30"
            >
              {/* Image with Dark Vignette/Gradient Layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5 z-10 pointer-events-none" />
              <img
                src={card.imageUrl}
                alt={card.author}
                className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700 pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Quotes Content overlaid at the bottom */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 z-20 flex flex-col gap-3 text-left">
                <p className="text-white font-sans font-black tracking-tight leading-snug text-sm sm:text-base uppercase italic">
                  {card.quote}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black tracking-wider text-slate-300">
                  <span className="text-red-500">—</span>
                  <span>{card.author}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-500" />
                  <span>{card.location}</span>
                </div>
              </div>

              {/* Decorative Scale Indicator on Card Top Right */}
              <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-xs text-[8px] font-black tracking-widest text-white/90 px-2.5 py-1 rounded-md uppercase border border-white/5">
                VERIFIED BUYER
              </div>
            </div>
          ))}
        </div>

        {/* Red Pill Call-to-Action button */}
        <div className="flex justify-center mt-2">
          <button
            onClick={handleButtonClick}
            className="bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm uppercase tracking-widest py-4 px-10 rounded-full shadow-lg hover:shadow-red-600/20 transition-all duration-300 select-none flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Shop all models</span>
            <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform duration-200" />
          </button>
        </div>

      </div>

      {/* WHY BUY FROM PRC SECTION */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12 border-t border-slate-100 pt-20" id="why-buy-from-prc">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-2">
          <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-red-600 uppercase">
            WHY PRC
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 uppercase leading-tight">
            WHY BUY FROM <span className="text-red-600 italic">PRC</span>
          </h2>
        </div>

        {/* 4 USPS grid cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: 7-day replacement */}
          <div className="bg-white border border-slate-100/80 rounded-[24px] p-6 sm:p-8 flex flex-col items-center text-center gap-4 shadow-xs hover:shadow-lg transition-all duration-300 group hover:border-red-600/10">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-sans font-black text-base text-slate-950 uppercase tracking-wide">
                7-day replacement
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                Turns up damaged? WhatsApp a clip and a fresh one ships out.
              </p>
            </div>
          </div>

          {/* Card 2: Made in India */}
          <div className="bg-white border border-slate-100/80 rounded-[24px] p-6 sm:p-8 flex flex-col items-center text-center gap-4 shadow-xs hover:shadow-lg transition-all duration-300 group hover:border-red-600/10">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform duration-300">
              <Warehouse className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-sans font-black text-base text-slate-950 uppercase tracking-wide">
                Made in India
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                Designed and shipped from our Bangalore warehouse.
              </p>
            </div>
          </div>

          {/* Card 3: Real support */}
          <div className="bg-white border border-slate-100/80 rounded-[24px] p-6 sm:p-8 flex flex-col items-center text-center gap-4 shadow-xs hover:shadow-lg transition-all duration-300 group hover:border-red-600/10">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform duration-300">
              <MessageCircle className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-sans font-black text-base text-slate-950 uppercase tracking-wide">
                Real support
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                WhatsApp us — actual humans, quick replies before & after you buy.
              </p>
            </div>
          </div>

          {/* Card 4: COD pan-India */}
          <div className="bg-white border border-slate-100/80 rounded-[24px] p-6 sm:p-8 flex flex-col items-center text-center gap-4 shadow-xs hover:shadow-lg transition-all duration-300 group hover:border-red-600/10">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform duration-300">
              <Banknote className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-sans font-black text-base text-slate-950 uppercase tracking-wide">
                COD pan-India
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                Pay cash on delivery anywhere, or save ₹100 paying online.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
