import React, { useState } from 'react';
import { Star, ShoppingBag, Flame, Check, Play } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  setCurrentView: (view: string) => void;
  setSelectedProductHandle: (handle: string) => void;
  addToCart: (product: Product, variantIndex?: number) => void;
}

export default function ProductCard({
  product,
  setCurrentView,
  setSelectedProductHandle,
  addToCart
}: ProductCardProps) {
  
  // Color selection state (default to first color if available)
  const colorsList = product.colors || ['Standard'];
  const colorCodesList = product.colorCodes || ['#1e293b'];
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const selectedColorName = colorsList[selectedColorIndex];

  // Calculate discount percentage
  const discountPercent = Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
  );
  
  const savedAmount = product.compareAtPrice - product.price;

  const handleCardClick = () => {
    setSelectedProductHandle(product.handle);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleCardClick();
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Default to selected color variant if possible, else 0
    addToCart(product, selectedColorIndex);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group product-card relative bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer h-full"
      id={`product-card-${product.id}`}
    >
      {/* Upper Badges & Main Thumbnail with Overlay Title */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden">
        
        {/* Top-Left Badges Stack */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 items-start">
          {product.overlayBadge && (
            <span className="bg-black/90 text-white font-black text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-md shadow-xs leading-none">
              {product.overlayBadge}
            </span>
          )}
          {product.secondaryBadge && (
            <span className="bg-black/90 text-white font-black text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-md shadow-xs leading-none">
              {product.secondaryBadge}
            </span>
          )}
        </div>

        {/* Top-Right Tag Badge */}
        {product.tag && (
          <span className="absolute top-4 right-4 z-10 bg-red-600 text-white font-black text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-md shadow-xs leading-none animate-pulse">
            {product.tag}
          </span>
        )}

        {/* Product Image */}
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Image overlay gradient at bottom */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-12 pb-4 px-4 flex flex-col justify-end text-left">
          {product.overlayTitle && (
            <span className="font-sans font-black text-lg sm:text-xl text-white tracking-tight leading-none uppercase">
              {product.overlayTitle}
            </span>
          )}
          {product.overlaySubtitle && (
            <span className="text-[10px] font-extrabold text-red-500 tracking-wider mt-0.5 uppercase leading-none">
              {product.overlaySubtitle}
            </span>
          )}
        </div>

        {/* Hover label in bottom-right of image */}
        <span className="absolute bottom-4 right-4 text-[9px] font-black tracking-widest text-white/80 flex items-center gap-1 select-none bg-black/30 backdrop-blur-xs px-2 py-0.5 rounded-full uppercase">
          • HOVER
        </span>
      </div>

      {/* Content Details */}
      <div className="p-4 sm:p-5 flex flex-col gap-4 flex-1 justify-between text-left">
        
        {/* Title, Category & Star rating */}
        <div className="flex flex-col gap-2">
          <h3 className="font-sans font-black text-sm sm:text-base text-slate-950 uppercase tracking-tight group-hover:text-red-600 transition-colors line-clamp-1 leading-snug">
            {product.title}
          </h3>

          {/* Color Name Info and Available Count */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold">
            <span>
              Colour: <strong className="text-slate-900 font-bold">{selectedColorName}</strong>
            </span>
            <span>
              • {product.stockCount} available
            </span>
          </div>

          {/* Color circle picker */}
          <div className="flex items-center gap-2.5 py-1">
            {colorCodesList.map((code, idx) => {
              const isActive = idx === selectedColorIndex;
              const isWhite = code.toLowerCase() === '#ffffff';
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColorIndex(idx);
                  }}
                  style={{ backgroundColor: code }}
                  className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform duration-200 hover:scale-110 flex items-center justify-center relative ${
                    isActive ? 'border-slate-950 scale-105 shadow-xs' : 'border-slate-200'
                  }`}
                  title={colorsList[idx] || ''}
                >
                  {isActive && (
                    <Check 
                      className={`w-3 h-3 font-bold ${
                        isWhite ? 'text-slate-950' : 'text-white drop-shadow-sm'
                      }`} 
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Price blocks */}
          <div className="flex flex-col gap-1 mt-1">
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-black text-slate-950 font-sans">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="bg-red-50 text-red-600 font-black text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md border border-red-100">
                {discountPercent}% OFF
              </span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              MRP <span className="line-through">₹{product.compareAtPrice.toLocaleString('en-IN')}</span>{' '}
              <span className="text-red-600 font-bold ml-1">Save ₹{savedAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Sold indicator */}
        {product.soldCountText && (
          <div className="bg-red-50/60 border border-red-100/40 rounded-xl px-3 py-1.5 flex items-center gap-2">
            <Flame className="w-3.5 h-3.5 text-red-600 fill-current animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-black text-red-600 uppercase tracking-wide">
              {product.soldCountText}
            </span>
          </div>
        )}

        {/* Action Buttons Stack */}
        <div className="flex flex-col gap-2 mt-1">
          <button
            onClick={handleActionClick}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider py-3 px-4 rounded-xl text-center shadow-xs hover:shadow-md transition duration-200 select-none flex items-center justify-center gap-1.5 cursor-pointer"
          >
            See Car in Action
          </button>
          
          <button
            onClick={handleQuickAdd}
            className="w-full border-2 border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl text-center transition duration-200 select-none flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            Add to cart
          </button>
        </div>

      </div>
    </div>
  );
}
