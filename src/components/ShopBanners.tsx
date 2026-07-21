import React from 'react';
import { 
  Car, 
  Disc, 
  Wind, 
  Compass, 
  Shield, 
  Mountain, 
  Wrench, 
  Cpu, 
  Battery, 
  Gauge, 
  Gift, 
  Flame, 
  ArrowRight 
} from 'lucide-react';

interface ShopBannersProps {
  setCurrentView: (view: string) => void;
  setSelectedProductHandle: (handle: string) => void;
}

export default function ShopBanners({ setCurrentView, setSelectedProductHandle }: ShopBannersProps) {
  
  const handleShopRedirect = (handle: string) => {
    setSelectedProductHandle(handle);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full flex flex-col gap-16 mt-20 border-t border-slate-100 pt-16" id="shop-performance-banners">
      
      {/* SECTION 1: RED THEME - ENGINEERED FOR PRECISION */}
      <div 
        className="w-full bg-slate-950 text-white rounded-[32px] overflow-hidden shadow-2xl relative border border-slate-900"
        id="engineered-for-precision-banner"
      >
        {/* Top Feature Row (Three cards, spaced nicely) */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-white/10 bg-black/40">
          
          <div className="flex items-center gap-4 p-6 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
              <Wind className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-black tracking-wider text-red-500 uppercase">Aerodynamic</h4>
              <p className="text-[13px] font-bold text-white uppercase mt-0.5">Racing Body</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Sleek GT design for maximum downforce.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-6 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
              <Disc className="w-6 h-6 animate-spin-slow" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-black tracking-wider text-red-500 uppercase">High-Grip</h4>
              <p className="text-[13px] font-bold text-white uppercase mt-0.5">Rubber Tires</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Maximum traction for drift and speed.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-6 hover:bg-white/5 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
              <Car className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-black tracking-wider text-red-500 uppercase">Racing GT</h4>
              <p className="text-[13px] font-bold text-white uppercase mt-0.5">Rear Wing</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Improved stability at high speeds.</p>
            </div>
          </div>

        </div>

        {/* Hero Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 lg:p-12 items-center">
          
          {/* Left Block: Info & Badges */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-[2px] bg-red-600 rounded-full"></span>
                <span className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
                  Performance Collection
                </span>
                <span className="w-8 h-[2px] bg-red-600 rounded-full"></span>
              </div>
              
              <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tighter italic uppercase text-white leading-none">
                Engineered For <span className="text-red-500">Precision</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl font-medium">
              Designed for enthusiasts who demand speed, precision, and durability. Featuring an aerodynamic racing body, high-grip rubber tires, precision steering, and premium construction for an authentic RC racing experience.
            </p>

            {/* Sub-features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              
              <div className="flex gap-3 bg-white/[0.03] border border-white/5 rounded-2xl p-4 hover:border-red-500/20 transition duration-300">
                <div className="w-8 h-8 rounded-lg bg-red-600/10 flex items-center justify-center text-red-500 shrink-0">
                  <Wind className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-black uppercase text-white tracking-wide">Aerodynamic Body</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">Sleek design engineered specifically for cutting through air resistance.</p>
                </div>
              </div>

              <div className="flex gap-3 bg-white/[0.03] border border-white/5 rounded-2xl p-4 hover:border-red-500/20 transition duration-300">
                <div className="w-8 h-8 rounded-lg bg-red-600/10 flex items-center justify-center text-red-500 shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-black uppercase text-white tracking-wide">Precision Steering</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">Dual active rates and digital servo micro-gears for micro-adjustments.</p>
                </div>
              </div>

              <div className="flex gap-3 bg-white/[0.03] border border-white/5 rounded-2xl p-4 hover:border-red-500/20 transition duration-300">
                <div className="w-8 h-8 rounded-lg bg-red-600/10 flex items-center justify-center text-red-500 shrink-0">
                  <Disc className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-black uppercase text-white tracking-wide">High-Grip Tires</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">Deep vulcanized tread rings providing reliable drift sliding control.</p>
                </div>
              </div>

              <div className="flex gap-3 bg-white/[0.03] border border-white/5 rounded-2xl p-4 hover:border-red-500/20 transition duration-300">
                <div className="w-8 h-8 rounded-lg bg-red-600/10 flex items-center justify-center text-red-500 shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-black uppercase text-white tracking-wide">Durable Construction</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">Impact-resistant chassis designed to protect internal radio modules.</p>
                </div>
              </div>

            </div>

            {/* Shop Redirect Button */}
            <button
              onClick={() => handleShopRedirect('pocket-f1-classic')}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-widest py-4 px-8 rounded-full shadow-lg hover:shadow-red-600/20 transition-all duration-300 self-start flex items-center gap-2 select-none cursor-pointer group"
            >
              <span>Shop Drift Inferno</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Block: Showcase Image of the car */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 via-transparent to-transparent z-10 pointer-events-none" />
            <img 
              src="https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=800&q=80" 
              alt="Drift RC Car showcase" 
              className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Spec Badge */}
            <div className="absolute bottom-4 right-4 bg-red-600 text-white font-black text-[9px] tracking-widest uppercase px-3 py-1.5 rounded-md shadow-lg z-20">
              1:76 drift spec
            </div>
          </div>

        </div>

        {/* Bottom Continuous Stripe Accent */}
        <div className="w-full bg-red-600 text-white py-3 overflow-hidden border-t border-red-500/30">
          <div className="flex justify-around items-center gap-12 font-sans font-black text-[11px] sm:text-xs tracking-[0.2em] uppercase select-none whitespace-nowrap animate-pulse">
            <span>• EXPERIENCE THE SPEED</span>
            <span className="hidden sm:inline">• DRIVE THE PASSION</span>
            <span>• UNLEASH PERFORMANCE</span>
            <span className="hidden md:inline">• DESKTOP DRIFT KING</span>
          </div>
        </div>

      </div>

      {/* SECTION 2: GREEN THEME - BUILT TO DOMINATE. MADE TO THRILL */}
      <div 
        className="w-full bg-slate-950 text-white rounded-[32px] overflow-hidden shadow-2xl relative border border-slate-900"
        id="built-to-dominate-banner"
      >
        {/* Top Floating Badge */}
        <div className="absolute top-6 left-6 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-lime-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-ping"></span>
          <span className="text-[9px] font-black tracking-widest text-lime-400 uppercase">
            /// Pocket Performance Series ///
          </span>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 lg:p-12 pt-16 items-center">
          
          {/* Left Column: Heading, intro paragraph and badges */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-2 mt-2">
              <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tighter italic uppercase text-white leading-none">
                Built to Dominate. <br/>
                <span className="text-lime-400">Made to Thrill.</span>
              </h2>
              
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-300 mt-2">
                Pocket sized. <span className="text-lime-400 underline decoration-lime-500/50 underline-offset-4 decoration-2">Real performance.</span> Limitless adventures.
              </p>
            </div>

            {/* High-Contrast Round Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1">
              
              <div className="border border-white/10 hover:border-lime-500/40 bg-white/[0.02] hover:bg-lime-500/[0.02] rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 transition duration-300">
                <Mountain className="w-5 h-5 text-lime-400" />
                <span className="text-[10px] font-black tracking-wider text-white uppercase">All-Terrain Ready</span>
              </div>

              <div className="border border-white/10 hover:border-lime-500/40 bg-white/[0.02] hover:bg-lime-500/[0.02] rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 transition duration-300">
                <Disc className="w-5 h-5 text-lime-400" />
                <span className="text-[10px] font-black tracking-wider text-white uppercase">High-Traction Tyres</span>
              </div>

              <div className="border border-white/10 hover:border-lime-500/40 bg-white/[0.02] hover:bg-lime-500/[0.02] rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 transition duration-300">
                <Cpu className="w-5 h-5 text-lime-400" />
                <span className="text-[10px] font-black tracking-wider text-white uppercase">Adjustable Suspension</span>
              </div>

              <div className="border border-white/10 hover:border-lime-500/40 bg-white/[0.02] hover:bg-lime-500/[0.02] rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 transition duration-300">
                <Shield className="w-5 h-5 text-lime-400" />
                <span className="text-[10px] font-black tracking-wider text-white uppercase">Durable Build</span>
              </div>

            </div>

            {/* Shop Redirect Button */}
            <button
              onClick={() => handleShopRedirect('pocket-monster-4wd')}
              className="mt-2 bg-lime-500 hover:bg-lime-600 text-slate-950 text-xs font-black uppercase tracking-widest py-4 px-8 rounded-full shadow-lg hover:shadow-lime-500/20 transition-all duration-300 self-start flex items-center gap-2 select-none cursor-pointer group"
            >
              <span>Shop Off-Road Monster</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-950" />
            </button>
          </div>

          {/* Right Column: High visual impact image of Off-Road vehicle */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-lime-500/20 via-transparent to-transparent z-10 pointer-events-none" />
            <img 
              src="https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=800&q=80" 
              alt="Crawler Offroad RC Car" 
              className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Top Speed Spec */}
            <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-sm text-lime-400 border border-lime-500/30 font-mono text-xs font-extrabold px-3 py-1.5 rounded-lg z-20 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-lime-400" />
              <span>4WD TORQUE MACHINE</span>
            </div>
          </div>

        </div>

        {/* Bottom Feature Pill Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-white/10 bg-black/60 text-slate-300">
          
          <div className="flex flex-col items-center gap-1.5 p-5 border-r border-b sm:border-b-0 border-white/10 hover:bg-white/5 transition duration-300 text-center">
            <Cpu className="w-5 h-5 text-lime-400" />
            <span className="text-[10px] font-black tracking-wider uppercase text-white">2.4GHz</span>
            <span className="text-[9px] text-slate-400 uppercase font-bold">Remote Control</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-5 border-r border-b sm:border-b-0 border-white/10 hover:bg-white/5 transition duration-300 text-center">
            <Battery className="w-5 h-5 text-lime-400" />
            <span className="text-[10px] font-black tracking-wider uppercase text-white">Long-Lasting</span>
            <span className="text-[9px] text-slate-400 uppercase font-bold">Battery Life</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-5 border-r border-b sm:border-b-0 border-white/10 hover:bg-white/5 transition duration-300 text-center">
            <Gauge className="w-5 h-5 text-lime-400 animate-pulse" />
            <span className="text-[10px] font-black tracking-wider uppercase text-white">High-Speed</span>
            <span className="text-[9px] text-slate-400 uppercase font-bold">Performance</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-5 border-r border-white/10 hover:bg-white/5 transition duration-300 text-center">
            <Wrench className="w-5 h-5 text-lime-400" />
            <span className="text-[10px] font-black tracking-wider uppercase text-white">Powerful</span>
            <span className="text-[9px] text-slate-400 uppercase font-bold">Brushless Motor</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-5 hover:bg-white/5 transition duration-300 text-center col-span-2 sm:col-span-1">
            <Gift className="w-5 h-5 text-lime-400" />
            <span className="text-[10px] font-black tracking-wider uppercase text-white">Perfect Gift</span>
            <span className="text-[9px] text-slate-400 uppercase font-bold">For Everyone</span>
          </div>

        </div>

      </div>

    </div>
  );
}
