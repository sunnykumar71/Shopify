import React from 'react';
import { Play, Flame, Award, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroBannerProps {
  setCurrentView: (view: string) => void;
  setSelectedProductHandle?: (handle: string) => void;
}

export default function HeroBanner({ setCurrentView, setSelectedProductHandle }: HeroBannerProps) {
  
  const handleFeaturedClick = () => {
    if (setSelectedProductHandle) {
      setSelectedProductHandle('pocket-drift-gt');
    }
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCatalogClick = () => {
    setCurrentView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white" id="shopify-hero-section">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Side: Conversion Copy & CTA */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left" id="hero-text-container">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-600/10 border border-orange-500/25 rounded-full text-xs font-bold tracking-wider text-orange-500 uppercase w-fit badge-pulse">
            <Flame className="w-3.5 h-3.5" />
            THE ORIGINAL 1:76 DESKTOP RC CHAMPION
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-white">
            Micro Scale. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
              Hobby Grade.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            Meet the viral pocket-sized RC cars that turn any office table, kitchen counter, or keyboard track into a high-octane drift grand prix. Outfitted with real gyros, working headlights, and digital proportional radio controls.
          </p>

          {/* Value Highlights */}
          <div className="grid grid-cols-2 gap-4 my-2 border-l-2 border-orange-600 pl-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-100">Gyro Drift Assist</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-100">25-Min Fast USB Charge</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-100">Cash on Delivery (COD)</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-100">2.4GHz Zero Interference</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4" id="hero-ctas">
            <button
              onClick={handleFeaturedClick}
              className="px-8 py-4 bg-orange-600 text-white text-sm font-bold tracking-wide rounded-xl hover:bg-orange-700 transition duration-200 transform hover:scale-[1.02] cursor-pointer shadow-lg shadow-orange-600/25 flex items-center justify-center gap-2 text-center"
            >
              <span>GET BEST SELLER (30% OFF)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleCatalogClick}
              className="px-8 py-4 bg-slate-900 border border-slate-800 text-slate-100 text-sm font-bold tracking-wide rounded-xl hover:bg-slate-800 hover:border-slate-700 transition duration-200 cursor-pointer flex items-center justify-center gap-2 text-center"
            >
              <span>EXPLORE ALL 5 MODELS</span>
            </button>
          </div>

          {/* Live urgency proof */}
          <div className="flex items-center gap-2.5 text-xs text-slate-400 mt-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>⚡ Only 8 items remaining of Drift GT in stock today!</span>
          </div>
        </div>

        {/* Right Side: Showcase Media (Custom Image Frame) */}
        <div className="lg:col-span-6 relative flex items-center justify-center" id="hero-image-container">
          {/* Main Decorative Frame resembling high-end photography */}
          <div className="relative w-full max-w-lg aspect-16/9 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 group">
            <img
              src="/src/assets/images/hero_pocket_car_1784638690649.jpg"
              alt="Hobby grade pocket RC car racing on an office desk, macro photorealistic shot"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            {/* Dark radial vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />

            {/* Quick Play Trigger (simulated video overlay) */}
            <button 
              onClick={handleFeaturedClick}
              className="absolute inset-0 m-auto w-14 h-14 bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition cursor-pointer animate-pulse"
              aria-label="Watch features"
            >
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </button>
          </div>

          {/* Floaters for social proof */}
          <div className="absolute -bottom-6 -left-4 sm:left-4 bg-slate-900 border border-slate-800 px-4 py-3 rounded-xl flex items-center gap-3 shadow-xl dark-glass-panel">
            <div className="w-8 h-8 rounded-full bg-orange-600/20 text-orange-500 flex items-center justify-center font-bold text-xs shrink-0">
              🔥
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white font-bold text-xs">Trending #1 Desk Toy</span>
              <span className="text-[10px] text-slate-400">12,400+ units sold worldwide</span>
            </div>
          </div>

          <div className="absolute -top-6 -right-4 sm:right-4 bg-slate-900 border border-slate-800 px-4 py-3 rounded-xl flex items-center gap-3 shadow-xl dark-glass-panel">
            <div className="text-orange-500 text-sm font-bold shrink-0">⭐ 4.9</div>
            <div className="flex flex-col text-left">
              <span className="text-white font-bold text-xs">Rated by Hobbyists</span>
              <span className="text-[10px] text-slate-400">100% verified reviews</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
