import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, ArrowRight, MessageCircle, Phone, MapPin, Sparkles, HelpCircle } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  setSelectedProductHandle?: (handle: string) => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: (query: string) => void;
}

export default function Header({
  currentView,
  setCurrentView,
  cart,
  setIsCartOpen,
  searchQuery,
  setSearchQuery,
  onSearchSubmit
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navigationItems = [
    { label: 'Shop', view: 'collection' },
    { label: 'Bundles', view: 'bundles' },
    { label: 'About', view: 'about' },
    { label: 'Contact', view: 'contact' },
    { label: 'Track Order', view: 'tracking' }
  ];

  const handleNavClick = (view: string) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearchSubmit(searchQuery);
      setCurrentView('collection');
      setShowSearchInput(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_15px_-4px_rgba(15,23,42,0.04)]" id="shopify-header">
      {/* Dynamic Continuous Marquee Announcement Bar */}
      <div 
        className="w-full bg-slate-950 text-white overflow-hidden py-1.5 border-b border-slate-800"
        id="announcement-bar"
      >
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 text-[10px] font-mono font-bold tracking-widest uppercase select-none">
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">✦</span> Pan-India Cash on Delivery (COD)
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">⚡</span> Ships Same-Day from Bangalore
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">★</span> Pay Online: Save ₹100 + Same-Day Dispatch
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">✦</span> 7-Day Replacement Guarantee
          </span>
          
          {/* Duplicate for seamless looping animation */}
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">✦</span> Pan-India Cash on Delivery (COD)
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">⚡</span> Ships Same-Day from Bangalore
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">★</span> Pay Online: Save ₹100 + Same-Day Dispatch
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-500 font-extrabold text-sm">✦</span> 7-Day Replacement Guarantee
          </span>
        </div>
      </div>

      {/* Primary Navigation Bar Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 relative">
        
        {/* Mobile menu trigger */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-slate-950 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          aria-label="Toggle mobile menu"
          id="btn-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5 text-red-600 animate-pulse-slow" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Logo Branding */}
        <div 
          onClick={() => handleNavClick('collection')} 
          className="flex items-center gap-2 cursor-pointer group select-none py-2"
          id="store-logo"
        >
          {/* Stylized high-performance vector logo representation */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Left wings / caliper lines */}
            <div className="flex flex-col gap-0.5 items-end justify-center">
              <span className="w-2.5 sm:w-3.5 h-[1.5px] bg-slate-950 rounded-full group-hover:translate-x-1.5 transition-transform duration-300"></span>
              <span className="w-4 sm:w-5.5 h-[2px] bg-red-600 rounded-full group-hover:translate-x-2 transition-transform duration-300"></span>
              <span className="w-2 sm:w-3 h-[1.5px] bg-slate-950 rounded-full group-hover:translate-x-1 transition-transform duration-300"></span>
            </div>
            
            {/* Logo Typography block */}
            <div className="flex flex-col items-center">
              <span className="font-display font-black text-xl sm:text-2xl tracking-tighter text-slate-950 leading-none group-hover:text-red-600 transition-colors duration-300">
                PRC
              </span>
              <span className="text-[7px] sm:text-[8px] font-mono font-black tracking-[0.35em] text-slate-950 leading-none uppercase -mt-0.5 border-t border-slate-200 pt-0.5 w-full text-center group-hover:text-slate-700 transition-colors">
                CARS
              </span>
            </div>

            {/* Right wings / caliper lines */}
            <div className="flex flex-col gap-0.5 items-start justify-center">
              <span className="w-2.5 sm:w-3.5 h-[1.5px] bg-slate-950 rounded-full group-hover:-translate-x-1.5 transition-transform duration-300"></span>
              <span className="w-4 sm:w-5.5 h-[2px] bg-red-600 rounded-full group-hover:-translate-x-2 transition-transform duration-300"></span>
              <span className="w-2 sm:w-3 h-[1.5px] bg-slate-950 rounded-full group-hover:-translate-x-1 transition-transform duration-300"></span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links (Space Grotesk display typeface, perfectly spaced) */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-4 xl:gap-7 text-xs lg:text-sm font-display font-bold tracking-wider uppercase" id="desktop-nav">
          {navigationItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.view)}
              className={`relative py-2 px-2.5 cursor-pointer transition-colors duration-200 group/nav ${
                currentView === item.view 
                  ? 'text-red-600 font-extrabold' 
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <span className="relative z-10">{item.label}</span>
              {/* Refined underline effect */}
              {currentView === item.view ? (
                <span className="absolute bottom-0 left-2.5 right-2.5 h-[2.5px] bg-red-600 rounded-full" />
              ) : (
                <span className="absolute bottom-0 left-2.5 right-2.5 h-[2.5px] bg-slate-950/80 rounded-full scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-300 origin-center" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls & Support Widget */}
        <div className="flex items-center gap-1 sm:gap-3" id="header-actions">
          
          {/* Elegant Expanding Search Bar */}
          <div className="relative flex items-center">
            {showSearchInput ? (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex items-center bg-slate-50 border border-slate-200 rounded-full pl-3.5 pr-1.5 py-1.5 w-44 sm:w-64 shadow-md transition-all duration-300 animate-fade-in-up">
                <input
                  type="text"
                  placeholder="Search pocket cars..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyPress={handleSearchKeyPress}
                  className="w-full text-xs bg-transparent focus:outline-none text-slate-950 font-bold placeholder-slate-400"
                  autoFocus
                />
                <button 
                  onClick={() => setShowSearchInput(false)} 
                  className="p-1 text-slate-400 hover:text-slate-950 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowSearchInput(true)}
                className="p-2 text-slate-700 hover:text-slate-950 hover:bg-slate-50 rounded-full cursor-pointer transition-all duration-150"
                aria-label="Search"
                id="btn-search-trigger"
              >
                <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>
            )}
          </div>

          {/* Premium WhatsApp support button - sleek styling */}
          <a 
            href="https://wa.me/916362346498" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hidden sm:flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-100 px-3.5 py-2 rounded-full text-xs font-black transition-all duration-200 shadow-[0_2px_10px_-4px_rgba(16,185,129,0.2)] hover:shadow-emerald-600/10 cursor-pointer select-none"
            id="whatsapp-chat-header-btn"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.002 5.286 5.286 0 11.81 0c3.162.001 6.132 1.233 8.37 3.473 2.238 2.24 3.467 5.211 3.466 8.372-.002 6.525-5.285 11.81-11.81 11.81-2.006-.002-3.98-.51-5.731-1.472L0 24zm6.29-4.103c1.67.993 3.31 1.52 5.5 1.52 5.312 0 9.635-4.322 9.637-9.638.001-2.576-1.002-5.001-2.822-6.822-1.821-1.821-4.247-2.822-6.824-2.822-5.314 0-9.637 4.322-9.639 9.639-.001 2.015.525 3.992 1.527 5.7L3.13 20.87l4.217-1.103zM16.54 14.5c-.26-.13-1.53-.75-1.77-.84-.24-.09-.41-.13-.58.13-.17.26-.65.82-.8 1-.15.17-.3.19-.56.06-.26-.13-1.1-.41-2.1-1.3-.78-.7-1.3-1.55-1.45-1.8-.15-.26-.02-.4.11-.53.12-.11.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.58-1.4-.8-1.92-.22-.52-.43-.45-.58-.45h-.5c-.17 0-.45.06-.69.32-.24.26-.91.89-.91 2.17 0 1.28.93 2.51 1.06 2.68.13.17 1.83 2.79 4.43 3.92.62.27 1.1.43 1.48.55.62.2 1.19.17 1.64.1.5-.07 1.53-.63 1.74-1.24.21-.61.21-1.13.15-1.24-.06-.11-.22-.17-.48-.3z"/>
            </svg>
            <span>Live Chat</span>
          </a>

          {/* Premium Shopping Cart icon button with indicator */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 text-slate-900 hover:text-red-600 rounded-full hover:bg-slate-50 cursor-pointer transition-all duration-150 flex items-center justify-center"
            aria-label="Open cart"
            id="btn-cart-trigger"
          >
            <ShoppingBag className="w-[19px] h-[19px] sm:w-[21px] sm:h-[21px]" />
            {totalCartCount > 0 && (
              <span className="absolute top-1 right-1 bg-red-600 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white badge-pulse">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Fully-Responsive High-End Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-x-0 bottom-0 top-[100px] sm:top-[112px] bg-slate-950/40 backdrop-blur-xs z-30 flex flex-col"
          id="mobile-nav-backdrop"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div 
            className="w-full max-w-sm bg-white h-full shadow-2xl border-r border-slate-100 flex flex-col justify-between p-6 overflow-y-auto animate-fade-in-up"
            id="mobile-nav-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Navigation Links block */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">NAVIGATE STORE</span>
                <div className="h-[1px] w-full bg-slate-100 mt-1" />
              </div>

              <div className="flex flex-col text-sm font-display font-extrabold uppercase tracking-wide">
                {navigationItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.view)}
                    className={`flex items-center justify-between text-left py-4 border-b border-slate-100 cursor-pointer group ${
                      currentView === item.view ? 'text-red-600 font-black' : 'text-slate-800 hover:text-slate-950'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${
                      currentView === item.view ? 'text-red-600 translate-x-1' : 'text-slate-400 group-hover:translate-x-1'
                    }`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Support Info card */}
            <div className="flex flex-col gap-4 mt-8 pt-6 border-t border-slate-100">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase font-mono">SUPPORT & DISPATCH</span>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/60 flex flex-col gap-3.5 text-xs">
                <div className="flex items-center gap-2.5 text-slate-700">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-medium">Ships same-day from Bangalore Warehouse</span>
                </div>
                
                <div className="flex items-center gap-2.5 text-slate-700">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-medium">+91 63623 46498 (10 AM - 7 PM IST)</span>
                </div>

                <div className="flex items-center justify-between text-slate-900 border-t border-slate-200/50 pt-2.5 mt-1">
                  <span className="flex items-center gap-2 font-semibold">
                    <MessageCircle className="w-4 h-4 text-emerald-500" />
                    WhatsApp Live Chat:
                  </span>
                  <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase border border-emerald-100">Online</span>
                </div>
              </div>

              {/* Huge responsive green WhatsApp support trigger button for mobile */}
              <a
                href="https://wa.me/916362346498"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-extrabold text-xs uppercase tracking-widest py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition duration-150 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.002 5.286 5.286 0 11.81 0c3.162.001 6.132 1.233 8.37 3.473 2.238 2.24 3.467 5.211 3.466 8.372-.002 6.525-5.285 11.81-11.81 11.81-2.006-.002-3.98-.51-5.731-1.472L0 24zm6.29-4.103c1.67.993 3.31 1.52 5.5 1.52 5.312 0 9.635-4.322 9.637-9.638.001-2.576-1.002-5.001-2.822-6.822-1.821-1.821-4.247-2.822-6.824-2.822-5.314 0-9.637 4.322-9.639 9.639-.001 2.015.525 3.992 1.527 5.7L3.13 20.87l4.217-1.103zM16.54 14.5c-.26-.13-1.53-.75-1.77-.84-.24-.09-.41-.13-.58.13-.17.26-.65.82-.8 1-.15.17-.3.19-.56.06-.26-.13-1.1-.41-2.1-1.3-.78-.7-1.3-1.55-1.45-1.8-.15-.26-.02-.4.11-.53.12-.11.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.58-1.4-.8-1.92-.22-.52-.43-.45-.58-.45h-.5c-.17 0-.45.06-.69.32-.24.26-.91.89-.91 2.17 0 1.28.93 2.51 1.06 2.68.13.17 1.83 2.79 4.43 3.92.62.27 1.1.43 1.48.55.62.2 1.19.17 1.64.1.5-.07 1.53-.63 1.74-1.24.21-.61.21-1.13.15-1.24-.06-.11-.22-.17-.48-.3z"/>
                </svg>
                <span>OPEN WHATSAPP CHAT</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

