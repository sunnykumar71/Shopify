import React from 'react';
import { Sparkles, ShoppingBag, Flame, Zap, ShieldCheck } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import PickYourRide from '../components/PickYourRide';
import ShopBanners from '../components/ShopBanners';
import DriftVideoSection from '../components/DriftVideoSection';
import BuyersReviewsAndUSPs from '../components/BuyersReviewsAndUSPs';
import InstaAndCustomizer from '../components/InstaAndCustomizer';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface BundlesPageProps {
  products: Product[];
  setCurrentView: (view: string) => void;
  setSelectedProductHandle: (handle: string) => void;
  addToCart: (product: Product, variantIndex?: number) => void;
}

export default function BundlesPage({
  products,
  setCurrentView,
  setSelectedProductHandle,
  addToCart
}: BundlesPageProps) {
  // Find bundle products specifically
  const bundleProducts = products.filter(
    p => 
      p.id.includes('bundle') || 
      p.title.toLowerCase().includes('pack') || 
      p.title.toLowerCase().includes('bundle') ||
      p.overlayBadge === '3-PACK COMBO'
  );

  return (
    <div className="flex flex-col min-h-screen bg-white" id="bundles-premium-landing">
      {/* 1. Hero Spotlight Banner */}
      <HeroBanner 
        setCurrentView={setCurrentView} 
        setSelectedProductHandle={setSelectedProductHandle} 
      />

      {/* 2. Featured Premium Bundles Showcase Section */}
      <section className="py-16 bg-slate-50 border-b border-slate-100" id="featured-bundles-showcase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-3.5 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 border border-red-200 rounded-full text-xs font-bold tracking-wider text-red-600 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Ultimate Hobby Value
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-950 uppercase tracking-tight">
              FEATURED COMBOS & SAVINGS BUNDLES
            </h2>
            <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
              Unlock the maximum discount with our professional 3-Pack and combo packs. Fully loaded with separate controllers so you can race, drift, and lift together instantly.
            </p>
          </div>

          {/* Render individual bundle cards using our high-end ProductCard component */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center max-w-4xl mx-auto">
            {bundleProducts.map((bundle) => (
              <div key={bundle.id} className="transform hover:-translate-y-1 transition duration-300">
                <ProductCard 
                  product={bundle}
                  setCurrentView={setCurrentView}
                  setSelectedProductHandle={setSelectedProductHandle}
                  addToCart={addToCart}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Category Selector (Pick Your Ride) */}
      <PickYourRide 
        products={products}
        setCurrentView={setCurrentView}
        setSelectedProductHandle={setSelectedProductHandle}
        addToCart={addToCart}
      />

      {/* 4. Interactive Brand Feature Posters "One by One" */}
      <ShopBanners 
        setCurrentView={setCurrentView} 
        setSelectedProductHandle={setSelectedProductHandle} 
      />

      {/* 5. Video Demonstration Showcase Section */}
      <DriftVideoSection />

      {/* 6. Customer Reviews & Brand USPs */}
      <BuyersReviewsAndUSPs setCurrentView={setCurrentView} />

      {/* 7. Instagram Wall & Build Your Own Customizer Section */}
      <InstaAndCustomizer />

      {/* 8. Bottom Bundle Urgency Callout */}
      <section className="bg-slate-950 text-white relative overflow-hidden py-16" id="bundle-offers-banner">
        <div className="absolute inset-0 bg-radial-at-t from-red-600/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-600/20 border border-red-500/30 rounded-full text-[10px] font-bold tracking-wider text-red-500 uppercase">
            ⚡ LIMITED STOCK FLASH DEAL
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight leading-none uppercase">
            UP TO ₹3,198 OFF <br />
            <span className="text-red-500">CONSTRUCTOR 3-PACK BUNDLE</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Get the full warehouse simulation: 1x Excavator with metal shovel, 1x 6WD Heavy Dumper, and 1x Pro Forklift with pallets. Includes three independent controllers.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <button
              onClick={() => {
                setSelectedProductHandle('constructor-3-pack-bundle');
                setCurrentView('product');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-red-600 text-white font-extrabold text-xs uppercase tracking-widest hover:bg-red-700 transition duration-150 shadow-xl shadow-red-600/20 cursor-pointer"
            >
              CLAIM YOUR BUNDLE PACK
            </button>
            <span className="text-xs text-slate-500 font-medium">
              *Only 12 packages remaining at this special price. Free delivery inside India.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
