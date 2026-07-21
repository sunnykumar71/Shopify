import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Grid, Star, X, Info } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ShopBanners from '../components/ShopBanners';
import DriftVideoSection from '../components/DriftVideoSection';
import BuyersReviewsAndUSPs from '../components/BuyersReviewsAndUSPs';
import InstaAndCustomizer from '../components/InstaAndCustomizer';
import { Product } from '../types';

interface CollectionPageProps {
  products: Product[];
  setCurrentView: (view: string) => void;
  setSelectedProductHandle: (handle: string) => void;
  addToCart: (product: Product, variantIndex?: number) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function CollectionPage({
  products,
  setCurrentView,
  setSelectedProductHandle,
  addToCart,
  searchQuery,
  setSearchQuery
}: CollectionPageProps) {
  const [filterType, setFilterType] = useState<'all' | 'drift' | 'crawler' | 'racer'>('all');
  const [filterStock, setFilterStock] = useState<'all' | 'in_stock'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low-high' | 'price-high-low' | 'rating'>('featured');

  // Reset all filters
  const resetFilters = () => {
    setFilterType('all');
    setFilterStock('all');
    setSortBy('featured');
    setSearchQuery('');
  };

  // Filter and sort items dynamically
  const processedProducts = useMemo(() => {
    let list = [...products];

    // Apply active text search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        p => p.title.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q)
      );
    }

    // Apply product drive/type filters
    if (filterType !== 'all') {
      if (filterType === 'drift') {
        list = list.filter(p => 
          p.title.toLowerCase().includes('drift') || 
          p.handle.includes('drift') || 
          p.id.includes('porsche') || 
          p.id.includes('bmw') || 
          (p.overlayBadge && p.overlayBadge.toLowerCase().includes('drift'))
        );
      } else if (filterType === 'crawler') {
        list = list.filter(p => 
          p.title.toLowerCase().includes('crawler') || 
          p.title.toLowerCase().includes('off-road') || 
          p.title.toLowerCase().includes('monster') || 
          p.title.toLowerCase().includes('thar') || 
          p.title.toLowerCase().includes('defender') || 
          p.title.toLowerCase().includes('atv') || 
          p.handle.includes('monster') || 
          p.handle.includes('thar') || 
          p.handle.includes('defender') || 
          p.handle.includes('atv')
        );
      } else if (filterType === 'racer') {
        list = list.filter(p => 
          p.title.toLowerCase().includes('racer') || 
          p.title.toLowerCase().includes('f1') || 
          p.title.toLowerCase().includes('police') || 
          p.title.toLowerCase().includes('interceptor') || 
          p.handle.includes('f1') || 
          p.handle.includes('police')
        );
      }
    }

    // Apply stock scarcity filters
    if (filterStock === 'in_stock') {
      list = list.filter(p => p.stockStatus === 'in_stock' || p.stockStatus === 'low_stock');
    }

    // Apply Sorting mechanics
    if (sortBy === 'price-low-high') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [products, searchQuery, filterType, filterStock, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left" id="collection-catalog-view">
      
      {/* Search Header query banner */}
      {searchQuery && (
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between mb-8 text-xs sm:text-sm text-slate-700">
          <span className="flex items-center gap-2 font-semibold">
            <Info className="w-4 h-4 text-red-500" />
            Showing results for: <strong className="text-slate-950">"{searchQuery}"</strong> ({processedProducts.length} items found)
          </span>
          <button 
            onClick={() => setSearchQuery('')} 
            className="text-slate-400 hover:text-slate-800 transition p-1 cursor-pointer flex items-center gap-1 text-xs uppercase font-extrabold"
          >
            Clear Search <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Hero Header of Collection */}
      <div className="flex flex-col gap-2.5 mb-10 border-b border-slate-100 pb-6">
        <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-950 uppercase tracking-tight">ALL PRODUCTS</h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
          Unlock your next desk racer or off-road crawler. Every car is hand-calibrated, complete with 2.4GHz remotes and fast USB chargers. Use side filters to narrow your search.
        </p>
      </div>

      {/* Sidebar + Product list Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Filter Control Sidebar (Desktop-only, sticky) */}
        <aside className="lg:col-span-3 flex flex-col gap-6" id="filters-sidebar">
          {/* Section 1: Categories */}
          <div className="flex flex-col gap-3.5 border-b border-slate-100 pb-5 text-xs font-semibold text-slate-600">
            <h3 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-red-600" />
              Filter By Type
            </h3>
            
            <div className="flex flex-col gap-2 pt-2 text-slate-800 font-medium">
              {[
                { label: 'All Micro Models', val: 'all' },
                { label: 'Desktop Drifting GTs', val: 'drift' },
                { label: 'Desk Crawlers (4WD)', val: 'crawler' },
                { label: 'High-Velocity Racers', val: 'racer' }
              ].map((item) => (
                <label key={item.val} className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="radio"
                    name="category_filter"
                    checked={filterType === item.val}
                    onChange={() => setFilterType(item.val as any)}
                    className="accent-red-600"
                  />
                  <span className={`${filterType === item.val ? 'text-red-600 font-bold' : ''}`}>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Section 2: Stock Availability */}
          <div className="flex flex-col gap-3.5 border-b border-slate-100 pb-5 text-xs font-semibold text-slate-600">
            <h3 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider">Availability</h3>
            
            <div className="flex flex-col gap-2 pt-1 text-slate-800 font-medium">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterStock === 'all'}
                  onChange={() => setFilterStock(filterStock === 'all' ? 'in_stock' : 'all')}
                  className="accent-red-600"
                />
                <span>Include Out Of Stock</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterStock === 'in_stock'}
                  onChange={() => setFilterStock(filterStock === 'in_stock' ? 'all' : 'in_stock')}
                  className="accent-red-600"
                />
                <span className={`${filterStock === 'in_stock' ? 'text-red-600 font-bold' : ''}`}>Ready to Ship Only</span>
              </label>
            </div>
          </div>

          {/* Reset Filters button */}
          <button
            onClick={resetFilters}
            className="w-full text-center py-2.5 border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 rounded-xl font-bold text-xs transition cursor-pointer"
          >
            RESET ALL FILTERS
          </button>
        </aside>

        {/* Right Side: Header Sort Actions + Grid Products */}
        <section className="lg:col-span-9 flex flex-col gap-6">
          
          {/* Small Top Bar: Count & Sort selection */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-4 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1">
              <Grid className="w-4 h-4 text-slate-400" />
              Showing <strong className="text-slate-950">{processedProducts.length}</strong> of {products.length} Products
            </span>

            {/* Sorting trigger */}
            <div className="flex items-center gap-2">
              <span>SORT BY:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-red-600 text-slate-800 font-bold cursor-pointer"
              >
                <option value="featured">Featured / Bestselling</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
              </select>
            </div>
          </div>

          {/* Catalog Grid list */}
          {processedProducts.length === 0 ? (
            <div className="text-center py-20 flex flex-col items-center justify-center gap-4">
              <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                <SlidersHorizontal className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 uppercase">No models found</h3>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                We couldn't find any products matching those specific filters or terms. Try clearing search filters to see the catalog.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 bg-slate-950 hover:bg-red-600 text-white rounded-xl text-xs font-bold uppercase transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="catalog-products-grid">
              {processedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  setCurrentView={setCurrentView}
                  setSelectedProductHandle={setSelectedProductHandle}
                  addToCart={addToCart}
                />
              ))}
            </div>
          )}

        </section>

      </div>

      {/* Interactive Brand Feature Posters "One by One" */}
      <ShopBanners 
        setCurrentView={setCurrentView} 
        setSelectedProductHandle={setSelectedProductHandle} 
      />

      {/* Video Demonstration Showcase Section */}
      <DriftVideoSection />

      {/* Customer Reviews & Brand USPs */}
      <BuyersReviewsAndUSPs setCurrentView={setCurrentView} />

      {/* Instagram Wall & Build Your Own Customizer Section */}
      <InstaAndCustomizer />

    </div>
  );
}
