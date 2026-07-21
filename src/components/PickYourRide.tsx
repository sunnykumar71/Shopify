import React, { useState } from 'react';
import { ShoppingBag, ArrowRight, Video, Check, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface PickYourRideProps {
  products: Product[];
  setCurrentView: (view: string) => void;
  setSelectedProductHandle: (handle: string) => void;
  addToCart: (product: Product, variantIndex?: number) => void;
}

export default function PickYourRide({
  products,
  setCurrentView,
  setSelectedProductHandle,
  addToCart
}: PickYourRideProps) {
  const [activeCategory, setActiveCategory] = useState('mini-rc');
  const [selectedF1Color, setSelectedF1Color] = useState('white');
  const [selectedBmwColor, setSelectedBmwColor] = useState('silver');

  // Categories definition matching the screenshot
  const categories = [
    {
      id: 'mini-rc',
      label: 'Mini RC - 1:64',
      image: 'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=150&q=80',
      isComingSoon: false
    },
    {
      id: 'big-drift',
      label: 'Big Drift - 1:16',
      image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=150&q=80',
      isComingSoon: false
    },
    {
      id: 'scale-1-20',
      label: '1:20 Scale',
      image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=150&q=80',
      isComingSoon: false
    },
    {
      id: 'construction',
      label: 'Construction',
      image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&w=150&q=80',
      isComingSoon: false
    },
    {
      id: 'polo',
      label: 'Polo',
      image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=150&q=80',
      isComingSoon: false
    },
    {
      id: 'scale-1-43',
      label: '1:43 Scale',
      image: '',
      isComingSoon: true,
      badge: 'COMING SOON'
    },
    {
      id: 'drone',
      label: 'Drone',
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=150&q=80',
      isComingSoon: true,
      badge: 'SOON'
    },
    {
      id: 'hobby-grade',
      label: 'Hobby Grade',
      image: '',
      isComingSoon: true,
      badge: 'COMING SOON'
    }
  ];

  // Map of category products
  const categoryProducts = {
    'mini-rc': [
      {
        id: 'prod_f1',
        title: 'Pocket F1 Classic Track RC',
        handle: 'pocket-f1-classic',
        price: 1699,
        compareAtPrice: 2299,
        discount: '26% OFF',
        saveText: 'Save ₹600',
        image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80',
        tagLeft: 'RC DRIFT',
        isNew: false,
        colors: [
          { name: 'white', code: '#FFFFFF' },
          { name: 'red', code: '#EF4444' }
        ],
        colorLabel: 'Colour: White - 2 available',
        originalProduct: products.find(p => p.id === 'prod_f1') || products[1]
      },
      {
        id: 'prod_monster',
        title: 'Tiger Monster Truck',
        handle: 'pocket-monster-4wd',
        price: 1899,
        compareAtPrice: 2899,
        discount: '34% OFF',
        saveText: 'Save ₹1,000',
        image: '/src/assets/images/crawler_car_1784638729090.jpg',
        tagLeft: 'RC',
        isNew: true,
        colors: [],
        colorLabel: '',
        originalProduct: products.find(p => p.id === 'prod_monster') || products[0]
      },
      {
        id: 'prod_bmw',
        title: 'Mini BMW M4',
        handle: 'pocket-bmw-drift',
        price: 1499,
        compareAtPrice: 2299,
        discount: '35% OFF',
        saveText: 'Save ₹800',
        image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=600&q=80',
        tagLeft: 'RC DRIFT',
        isNew: true,
        colors: [
          { name: 'silver', code: '#D1D5DB' },
          { name: 'black', code: '#111827' }
        ],
        colorLabel: 'Colour: Silver - 2 available',
        originalProduct: products.find(p => p.id === 'prod_bmw') || products[2]
      }
    ],
    'big-drift': [
      {
        id: 'prod_porsche',
        title: 'Pocket Porsche GT3 Drift RC',
        handle: 'pocket-porsche-gt3',
        price: 1299,
        compareAtPrice: 1999,
        discount: '35% OFF',
        saveText: 'Save ₹700',
        image: '/src/assets/images/drift_car_1784638713375.jpg',
        tagLeft: 'RC DRIFT',
        isNew: false,
        colors: [],
        colorLabel: '',
        originalProduct: products.find(p => p.id === 'prod_porsche') || products[3]
      }
    ],
    'scale-1-20': [
      {
        id: 'prod_thar',
        title: 'Pocket Thar Off-Road RC',
        handle: 'pocket-thar-offroad',
        price: 1299,
        compareAtPrice: 1999,
        discount: '35% OFF',
        saveText: 'Save ₹700',
        image: 'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&w=600&q=80',
        tagLeft: 'RC OFF-ROAD',
        isNew: false,
        colors: [],
        colorLabel: '',
        originalProduct: products.find(p => p.id === 'prod_thar') || products[2]
      }
    ],
    'construction': [
      {
        id: 'prod_excavator',
        title: 'Pocket Crawler Excavator RC',
        handle: 'pocket-crawler-excavator',
        price: 1899,
        compareAtPrice: 2999,
        discount: '37% OFF',
        saveText: 'Save ₹1,100',
        image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&w=600&q=80',
        tagLeft: 'CONSTRUCTION',
        isNew: true,
        colors: [],
        colorLabel: '',
        originalProduct: products.find(p => p.id === 'prod_excavator')
      },
      {
        id: 'prod_dumper',
        title: 'Pocket Heavy Dumper 6WD',
        handle: 'pocket-heavy-dumper',
        price: 1799,
        compareAtPrice: 2699,
        discount: '33% OFF',
        saveText: 'Save ₹900',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
        tagLeft: 'CONSTRUCTION',
        isNew: false,
        colors: [],
        colorLabel: '',
        originalProduct: products.find(p => p.id === 'prod_dumper')
      }
    ],
    'polo': [
      {
        id: 'prod_bmw',
        title: 'Pocket BMW Drift RC',
        handle: 'pocket-bmw-drift',
        price: 1399,
        compareAtPrice: 2199,
        discount: '36% OFF',
        saveText: 'Save ₹800',
        image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80',
        tagLeft: 'RC DRIFT',
        isNew: false,
        colors: [],
        colorLabel: '',
        originalProduct: products.find(p => p.id === 'prod_bmw')
      }
    ]
  };

  const activeCategoryProducts = categoryProducts[activeCategory as keyof typeof categoryProducts] || categoryProducts['mini-rc'];

  const handleProductRedirect = (handle: string) => {
    setSelectedProductHandle(handle);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleActionClick = (handle: string) => {
    handleProductRedirect(handle);
  };

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-100" id="pick-your-ride-section">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-12 text-center">
        
        {/* 1. Header Text matching the screenshot */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-black tracking-[0.3em] text-red-500 uppercase">
            SHOP ALL
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950 uppercase leading-none">
            PICK YOUR <span className="text-red-600">RIDE</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold max-w-lg mt-1">
            Every model, one cart — mix scales and check out once.
          </p>
        </div>

        {/* 2. Category Circular list matching screenshot style exactly */}
        <div className="w-full overflow-x-auto scrollbar-none pb-4">
          <div className="flex items-start justify-start md:justify-center gap-6 md:gap-10 min-w-max px-4">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              
              if (category.isComingSoon) {
                return (
                  <div key={category.id} className="flex flex-col items-center gap-3 opacity-60">
                    <div className="w-20 h-20 rounded-full border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center p-2 text-center">
                      <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase leading-none">
                        COMING
                      </span>
                      <span className="text-[8px] font-black tracking-widest text-slate-400 uppercase leading-none mt-0.5">
                        SOON
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-tight">
                        {category.label}
                      </span>
                      <span className="text-[8px] font-black text-slate-400 tracking-wider uppercase mt-0.5">
                        {category.badge}
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className="flex flex-col items-center gap-3 cursor-pointer group select-none"
                >
                  {/* Concentric Double Ring on Active Category */}
                  <div className={`relative rounded-full p-[2px] transition duration-300 ${
                    isActive 
                      ? 'ring-1 ring-slate-300 ring-offset-4 ring-offset-white' 
                      : 'hover:scale-105'
                  }`}>
                    <img
                      src={category.image}
                      alt={category.label}
                      className={`w-16 h-16 rounded-full object-cover shadow-sm ${
                        isActive ? 'border-2 border-red-600' : 'border border-slate-200'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <span className={`text-[11px] font-black uppercase tracking-tight transition duration-200 ${
                    isActive ? 'text-red-600' : 'text-slate-600 group-hover:text-slate-900'
                  }`}>
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Products row + View Virtual Store block */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch text-left mt-4">
          
          {/* Dynamic filtered Product Cards */}
          {activeCategoryProducts.map((p) => {
            return (
              <div 
                key={p.id}
                className="lg:col-span-3 bg-white border border-slate-200 rounded-[28px] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300"
              >
                {/* Image layout area */}
                <div className="relative aspect-[4/3] bg-slate-50 overflow-hidden">
                  <span className="absolute top-4 left-4 bg-black text-white font-black text-[9px] tracking-widest uppercase px-3 py-1.5 rounded-lg z-10">
                    {p.tagLeft}
                  </span>
                  
                  <span className="absolute top-4 right-4 text-white font-black text-[10px] tracking-widest uppercase z-10 drop-shadow-md">
                    PRC CARS
                  </span>

                  {p.isNew && (
                    <span className="absolute top-12 left-4 bg-red-600 text-white font-black text-[8px] tracking-widest uppercase px-2.5 py-1 rounded-md z-10 animate-bounce">
                      NEW
                    </span>
                  )}

                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-full object-cover hover:scale-105 transition duration-500 cursor-pointer"
                    onClick={() => handleProductRedirect(p.handle)}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Card Content details */}
                <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 
                      onClick={() => handleProductRedirect(p.handle)}
                      className="font-sans font-black text-sm uppercase text-slate-950 cursor-pointer hover:text-red-600 transition"
                    >
                      {p.title}
                    </h3>

                    {/* Conditional Colors and availability */}
                    {p.colors && p.colors.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase">
                          {p.id === 'prod_f1' 
                            ? `Colour: ${selectedF1Color.toUpperCase()} - 2 available` 
                            : `Colour: ${selectedBmwColor.toUpperCase()} - 2 available`
                          }
                        </span>
                        <div className="flex gap-1.5">
                          {p.colors.map((c) => {
                            const isColorSelected = p.id === 'prod_f1' 
                              ? selectedF1Color === c.name 
                              : selectedBmwColor === c.name;
                            return (
                              <button
                                key={c.name}
                                onClick={() => p.id === 'prod_f1' ? setSelectedF1Color(c.name) : setSelectedBmwColor(c.name)}
                                className={`w-4 h-4 rounded-full border flex items-center justify-center cursor-pointer`}
                                style={{ backgroundColor: c.code, borderColor: '#D1D5DB' }}
                                title={c.name}
                              >
                                {isColorSelected && (
                                  <Check className={`w-2.5 h-2.5 ${c.name === 'white' || c.name === 'silver' ? 'text-black' : 'text-white'}`} />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pricing and core actions */}
                  <div className="flex flex-col gap-3 border-t border-slate-100 pt-4">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono font-black text-slate-950 text-xl">₹{p.price}</span>
                        <span className="bg-red-50 text-red-600 border border-red-100 font-black text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-md">
                          {p.discount}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                        MRP <span className="line-through">₹{p.compareAtPrice}</span> • {p.saveText}
                      </span>
                    </div>

                    {/* Action buttons list */}
                    <div className="flex flex-col gap-2 mt-1">
                      <button
                        onClick={() => handleActionClick(p.handle)}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-[10px] sm:text-xs uppercase tracking-widest py-3 px-4 rounded-xl shadow-xs transition duration-200 text-center flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>See Car in Action</span>
                      </button>

                      <button
                        onClick={() => {
                          if (p.originalProduct) {
                            addToCart(p.originalProduct, 0);
                          }
                        }}
                        className="w-full bg-white hover:bg-slate-50 text-slate-950 border border-slate-200 font-black text-[10px] sm:text-xs uppercase tracking-widest py-3 px-4 rounded-xl transition duration-200 text-center flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to cart</span>
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}

          {/* 4. View Virtual Store Red Block Card on the right */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center bg-slate-50 border border-slate-100 rounded-[28px] p-6 text-center shrink-0">
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center shadow-inner">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-sans font-black text-sm text-slate-950 uppercase tracking-wide">
                  EXPAND THE GARAGE
                </h4>
                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed max-w-[160px] mx-auto">
                  Find heavy crawlers, speed racers, and precision drift monsters.
                </p>
              </div>
              
              <button
                onClick={() => {
                  setCurrentView('collection');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-black text-[10px] sm:text-xs uppercase tracking-widest py-4 px-6 rounded-full shadow-lg hover:shadow-red-500/20 transition-all duration-300 flex items-center gap-1.5 select-none cursor-pointer"
                id="view-virtual-store-button"
              >
                <span>View Virtual Store</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
