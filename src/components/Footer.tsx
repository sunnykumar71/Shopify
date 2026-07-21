import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

// Built-in high-quality SVGs for brand accuracy
const WhatsAppSvg = () => (
  <svg className="w-3.5 h-3.5 text-white fill-current" viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.449 5.4 0 9.794-4.402 9.797-9.817.002-2.624-1.012-5.088-2.859-6.937C16.37 1.993 13.916.974 11.29.974c-5.405 0-9.8 4.403-9.803 9.819 0 1.942.548 3.447 1.588 5.247l-.993 3.626 3.73-.978c1.55.918 2.856 1.47 4.252 1.47zM17.51 15.65c-.29-.145-1.72-.85-1.985-.945-.266-.096-.46-.145-.654.145-.193.29-.75.945-.918 1.137-.168.194-.338.218-.627.072-1.516-.757-2.52-1.32-3.52-3.036-.264-.452-.09-.695.053-.837.13-.127.29-.338.435-.507.145-.168.193-.29.29-.483.097-.193.048-.36-.024-.507-.073-.145-.654-1.577-.895-2.158-.236-.569-.475-.49-.654-.497-.17-.007-.362-.007-.555-.007s-.507.072-.772.36c-.266.29-1.014.992-1.014 2.422 0 1.43 1.038 2.81 1.183 3.002.145.19 2.04 3.11 4.94 4.368.69.298 1.23.476 1.65.61.693.22 1.324.19 1.823.11.556-.09 1.72-.7 1.962-1.375.24-.674.24-1.254.168-1.375-.07-.12-.26-.194-.55-.339z" />
  </svg>
);

const InstagramSvg = () => (
  <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const YoutubeSvg = () => (
  <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function Footer({ setCurrentView }: FooterProps) {
  const handlePageLink = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-zinc-300 font-sans border-t border-zinc-900" id="shopify-footer">
      {/* Main Footer Directory Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Column 1: Brand & Socials */}
        <div className="flex flex-col gap-5">
          {/* Replica Sports Car Vector & Wordmark Logo */}
          <div className="flex flex-col items-start select-none">
            <svg className="w-44 h-12 text-white -mb-1" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Premium sports car silhouette path */}
              <path d="M20,44 C45,32 65,18 105,16 C145,14 170,28 180,44" stroke="white" strokeWidth="3" strokeLinecap="round" />
              <path d="M5,48 L195,48" stroke="white" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
              <path d="M165,34 L185,31 L183,43" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M80,24 C108,22 130,26 142,34" stroke="white" strokeWidth="1.5" opacity="0.8" strokeLinecap="round" />
            </svg>
            
            <div className="flex flex-col items-center pl-4 -mt-3.5">
              <span className="text-3xl font-black italic tracking-widest text-white leading-none">PRC</span>
              <div className="flex items-center gap-2 w-full mt-1">
                <div className="h-[1.5px] bg-white flex-1 opacity-70"></div>
                <span className="text-[10px] font-black italic tracking-[0.25em] text-white leading-none">CARS</span>
                <div className="h-[1.5px] bg-white flex-1 opacity-70"></div>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-zinc-400 leading-relaxed max-w-[290px] mt-2">
            Gift-ready mini RC drift cars — 1:64 RC drift cars. Pan-India COD, ships in 24 hrs from Bangalore.
          </p>

          {/* Social Buttons */}
          <div className="flex items-center gap-3.5 mt-3">
            {/* Instagram */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center hover:scale-110 transition shadow"
              aria-label="Instagram"
            >
              <InstagramSvg />
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/916362346498" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition shadow"
              aria-label="WhatsApp"
            >
              <WhatsAppSvg />
            </a>

            {/* YouTube */}
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-8 h-8 rounded-full bg-[#FF0000] flex items-center justify-center hover:scale-110 transition shadow"
              aria-label="YouTube"
            >
              <YoutubeSvg />
            </a>
          </div>
        </div>

        {/* Column 2: Contact */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-sm tracking-widest text-white uppercase mb-1">CONTACT</h3>
          <div className="flex flex-col gap-4">
            
            {/* WhatsApp row */}
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                <WhatsAppSvg />
              </div>
              <span className="text-xs font-semibold text-zinc-300">
                +91 63623 46498 · <a href="https://wa.me/916362346498" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-bold hover:underline">WhatsApp</a>
              </span>
            </div>

            {/* Email row */}
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-lg bg-red-600 flex items-center justify-center shrink-0">
                <Mail className="w-3.5 h-3.5 text-white" />
              </div>
              <a href="mailto:hello@pocketrccars.com" className="text-xs font-semibold text-zinc-300 hover:text-white transition">
                hello@pocketrccars.com
              </a>
            </div>

          </div>
        </div>

        {/* Column 3: Links */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-sm tracking-widest text-white uppercase mb-1">LINKS</h3>
          <ul className="space-y-3.5 text-xs font-semibold">
            <li>
              <button 
                onClick={() => handlePageLink('collection')} 
                className="text-red-500 hover:text-white transition text-left cursor-pointer"
              >
                Shop
              </button>
            </li>
            <li>
              <button 
                onClick={() => handlePageLink('tracking')} 
                className="text-red-500 hover:text-white transition text-left cursor-pointer"
              >
                Track order
              </button>
            </li>
            <li>
              <button 
                onClick={() => handlePageLink('privacy')} 
                className="text-red-500 hover:text-white transition text-left cursor-pointer"
              >
                Privacy
              </button>
            </li>
            <li>
              <button 
                onClick={() => handlePageLink('returns')} 
                className="text-red-500 hover:text-white transition text-left cursor-pointer"
              >
                Terms
              </button>
            </li>
            <li>
              <button 
                onClick={() => handlePageLink('shipping')} 
                className="text-red-500 hover:text-white transition text-left cursor-pointer"
              >
                Shipping
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Ships From (Warehouse Card) */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-sm tracking-widest text-white uppercase mb-1">SHIPS FROM</h3>
          
          <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 relative flex flex-col items-center justify-center min-h-[120px] shadow-lg">
            {/* WAREHOUSE Red Badge */}
            <span className="absolute top-4 left-4 text-[9px] font-black tracking-widest px-2.5 py-1 bg-red-600 text-white rounded-md">
              WAREHOUSE
            </span>

            {/* Google Maps Pin Pill Button */}
            <button 
              onClick={() => window.open('https://maps.google.com/?q=Yelahanka+1st+Stage,+Bengaluru', '_blank')}
              className="bg-black hover:bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 transition cursor-pointer select-none mt-4 shadow"
            >
              <span className="text-red-500 text-sm">📍</span>
              <span>Open in Google Maps</span>
            </button>
          </div>

          <div className="text-left mt-1.5">
            <p className="text-xs text-zinc-400 font-medium">Yelahanka 1st Stage, Bengaluru</p>
            <p className="text-xs text-red-500 font-extrabold mt-1">Flagship store · Coming soon</p>
          </div>
        </div>

      </div>

      {/* Centered Bottom Credits & GSTIN Legal Bar */}
      <div className="border-t border-zinc-900 bg-black py-8">
        <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center justify-center gap-1.5">
          <p className="text-xs text-zinc-400 font-medium">
            &copy; {new Date().getFullYear()} PRC Cars · <span className="font-semibold text-zinc-300">GSTIN 29AMVPI3949R1ZQ</span>
          </p>
          <p className="text-[11px] text-zinc-500 font-medium">
            Yelahanka, Bengaluru · Open Mon–Sun 10AM – 8:30PM
          </p>
        </div>
      </div>
    </footer>
  );
}

