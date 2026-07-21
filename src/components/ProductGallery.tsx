import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const [isHovered, setIsHovered] = useState(false);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.8)'
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setZoomStyle({
      transformOrigin: 'center',
      transform: 'scale(1)'
    });
  };

  return (
    <div className="flex flex-col gap-4 w-full" id="product-gallery">
      {/* Large Featured Canvas */}
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shadow-xs group">
        <div 
          className="w-full h-full overflow-hidden cursor-zoom-in relative"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={images[activeIndex]}
            alt={`${title} view ${activeIndex + 1}`}
            className="w-full h-full object-cover transition-transform duration-200 ease-out"
            style={zoomStyle}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Hover zoom notifier */}
        {!isHovered && (
          <div className="absolute bottom-4 right-4 bg-slate-950/70 text-white rounded-full p-2 text-xs flex items-center gap-1.5 pointer-events-none backdrop-blur-xs">
            <ZoomIn className="w-3.5 h-3.5" />
            <span className="text-[10px] font-semibold tracking-wider uppercase">Hover to zoom</span>
          </div>
        )}

        {/* Side Nav Chevrons */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-slate-800 p-2 rounded-full shadow-md transition cursor-pointer flex items-center justify-center border border-slate-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-slate-800 p-2 rounded-full shadow-md transition cursor-pointer flex items-center justify-center border border-slate-100"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Grid of Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2.5" id="gallery-thumbnails">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`aspect-square rounded-xl overflow-hidden bg-slate-50 border-2 transition-all cursor-pointer ${
                activeIndex === idx 
                  ? 'border-orange-600 scale-[0.98]' 
                  : 'border-transparent hover:border-slate-300'
              }`}
            >
              <img
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
