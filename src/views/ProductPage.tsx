import React, { useState, useMemo } from 'react';
import { Star, Truck, RefreshCw, Award, ShieldAlert, ShoppingCart, CreditCard, ChevronRight, MessageSquare, Plus, Minus, ArrowLeft } from 'lucide-react';
import ProductGallery from '../components/ProductGallery';
import { Product, ProductVariant, Review } from '../types';

interface ProductPageProps {
  product: Product;
  allProducts: Product[];
  setCurrentView: (view: string) => void;
  setSelectedProductHandle: (handle: string) => void;
  addToCart: (product: Product, variantIndex?: number) => void;
}

export default function ProductPage({
  product,
  allProducts,
  setCurrentView,
  setSelectedProductHandle,
  addToCart
}: ProductPageProps) {
  // Variant states
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Accordion lists: 'specs' | 'warranty' | 'shipping'
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'warranty' | 'shipping' | null>('specs');

  // Customer Reviews state
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews);
  const [newAuthor, setNewAuthor] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState(false);

  const activeVariant: ProductVariant = useMemo(() => {
    return product.variants[selectedVariantIdx] || product.variants[0];
  }, [product, selectedVariantIdx]);

  const discountPercent = Math.round(
    ((activeVariant.compareAtPrice - activeVariant.price) / activeVariant.compareAtPrice) * 100
  );

  const handleVariantChange = (idx: number) => {
    setSelectedVariantIdx(idx);
    setQuantity(1);
  };

  const handleAddToCartClick = () => {
    // Add multiple quantities
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedVariantIdx);
    }
  };

  const handleBuyNowClick = () => {
    // Clear and direct add to cart, then checkout
    handleAddToCartClick();
    setCurrentView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newContent.trim() || !newTitle.trim()) {
      alert('Please fill out all required fields to submit your review.');
      return;
    }

    const newRev: Review = {
      id: `rev_custom_${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      date: 'Today',
      verified: true,
      title: newTitle,
      content: newContent
    };

    setReviewsList((prev) => [newRev, ...prev]);
    setNewAuthor('');
    setNewTitle('');
    setNewContent('');
    setNewRating(5);
    setShowReviewForm(false);
    setReviewSuccessMsg(true);
    setTimeout(() => setReviewSuccessMsg(false), 4000);
  };

  // Extract related products (excluding self)
  const relatedProducts = useMemo(() => {
    return allProducts.filter(p => p.id !== product.id).slice(0, 3);
  }, [allProducts, product]);

  const handleRelatedClick = (handle: string) => {
    setSelectedProductHandle(handle);
    setSelectedVariantIdx(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left" id="product-detail-view">
      {/* Return link */}
      <button 
        onClick={() => { setCurrentView('collection'); window.scrollTo({ top: 0 }); }}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-red-600 mb-6 transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO SHOP CATALOG</span>
      </button>

      {/* Main Product Frame Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Product Gallery */}
        <div className="lg:col-span-6 w-full">
          <ProductGallery images={product.images} title={product.title} />
        </div>

        {/* Right Side: Product Details Column */}
        <div className="lg:col-span-6 flex flex-col gap-6" id="product-meta-sidebar">
          
          {/* Header Specs, Badge and Reviews summary */}
          <div className="flex flex-col gap-2 border-b border-slate-100 pb-4">
            <span className="bg-red-600 text-white font-black text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-md shadow-sm w-fit animate-pulse">
              SAVE {discountPercent}% TODAY
            </span>
            
            <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-950 uppercase tracking-tight mt-1">
              {product.title}
            </h1>

            {/* Ratings Summary */}
            <div className="flex items-center gap-2.5 mt-1.5 text-xs font-semibold">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 fill-current ${i < Math.floor(product.rating) ? 'text-amber-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="text-slate-900">{product.rating} / 5 stars</span>
              <span className="text-slate-300">•</span>
              <button 
                onClick={() => {
                  const el = document.getElementById('customer-reviews-tab');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-orange-600 hover:underline cursor-pointer"
              >
                {reviewsList.length} Customer Reviews
              </button>
            </div>
          </div>

          {/* Price Tag */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-slate-950 font-sans">₹{activeVariant.price.toLocaleString('en-IN')}</span>
            <span className="text-sm text-slate-400 line-through font-sans">₹{activeVariant.compareAtPrice.toLocaleString('en-IN')}</span>
          </div>

          {/* Product Short Description */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            {product.shortDescription}
          </p>

          {/* Variants Selectors */}
          {product.variants.length > 1 && (
            <div className="flex flex-col gap-3.5 border-t border-b border-slate-100 py-5 text-xs font-semibold" id="variant-selector-panel">
              <span className="text-slate-400 uppercase tracking-wider text-[10px]">Select Package Options</span>
              <div className="flex flex-col gap-2">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    onClick={() => handleVariantChange(idx)}
                    className={`flex items-center justify-between p-3.5 border-2 rounded-xl text-left font-bold transition cursor-pointer ${
                      selectedVariantIdx === idx 
                        ? 'border-red-600 bg-red-50/5 text-slate-950' 
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-900">{v.name}</span>
                      <span className="text-[10px] text-slate-400 mt-0.5">
                        {v.stock > 0 ? `✓ ${v.stock} packages in stock` : '❌ Out of stock'}
                      </span>
                    </div>
                    <span className="font-sans text-sm font-extrabold">₹{v.price.toLocaleString('en-IN')}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Scarcity / Stock Meter */}
          {activeVariant.stock < 6 ? (
            <div className="flex flex-col gap-1.5 p-4 bg-orange-50/10 border border-orange-100 rounded-xl" id="scarcity-meter">
              <span className="text-xs font-bold text-orange-600 flex items-center gap-1.5">
                🔥 SELLING FAST: ONLY {activeVariant.stock} PACKAGES REMAINING TODAY!
              </span>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-orange-600 rounded-full" 
                  style={{ width: `${(activeVariant.stock / 10) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 p-3 bg-emerald-50/10 border border-emerald-100 rounded-xl text-xs font-bold text-emerald-600">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
              <span>✓ IN STOCK & READY FOR SAME-DAY DISPATCH</span>
            </div>
          )}

          {/* Quantity and Checkout Controls */}
          <div className="flex flex-col gap-3" id="purchase-cta-actions">
            
            {/* Quantity adjustment row */}
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="text-slate-500 uppercase text-[10px] tracking-wider">Quantity</span>
              <div className="flex items-center border border-slate-200 rounded-xl h-11 overflow-hidden bg-slate-50">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 text-slate-500 hover:bg-slate-100 h-full flex items-center justify-center cursor-pointer font-bold"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 text-sm font-extrabold text-slate-950 font-sans select-none">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(activeVariant.stock, quantity + 1))}
                  className="px-4 text-slate-500 hover:bg-slate-100 h-full flex items-center justify-center cursor-pointer font-bold"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Core checkout buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <button
                onClick={handleAddToCartClick}
                className="bg-slate-950 hover:bg-slate-800 text-white h-13 rounded-xl text-xs font-bold tracking-wider uppercase transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              
              <button
                onClick={handleBuyNowClick}
                className="bg-orange-600 hover:bg-orange-700 text-white h-13 rounded-xl text-xs font-bold tracking-wider uppercase transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-600/10"
              >
                <CreditCard className="w-4 h-4" />
                <span>Buy It Now (COD)</span>
              </button>
            </div>
          </div>

          {/* SSL / Secure trust seals */}
          <div className="flex items-center justify-center sm:justify-start gap-4 text-[10px] text-slate-400 font-semibold border-b border-slate-100 pb-5">
            <span className="flex items-center gap-1">🛡️ SSL Encrypted</span>
            <span className="flex items-center gap-1">🚚 Tracked Delivery</span>
            <span className="flex items-center gap-1">💵 Cash on Delivery</span>
          </div>

          {/* Core Trust Pillars Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-slate-700">
            <div className="flex items-start gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl">
              <Truck className="w-5 h-5 text-orange-500 shrink-0" />
              <div>
                <strong className="text-slate-900 block font-bold">Fast tracked shipping</strong>
                <p className="text-[10px] text-slate-500 mt-0.5">Dispatches in 24 hours. Delivery takes between 3-5 business days.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl">
              <RefreshCw className="w-5 h-5 text-orange-500 shrink-0" />
              <div>
                <strong className="text-slate-900 block font-bold">7-Day Replacement Guarantee</strong>
                <p className="text-[10px] text-slate-500 mt-0.5">100% free structural replacement in case of manufacturing faults.</p>
              </div>
            </div>
          </div>

          {/* Accordions (Specs, Warranty, Shipping details) */}
          <div className="flex flex-col border border-slate-200 rounded-xl overflow-hidden mt-2 text-xs font-semibold" id="accordions-block">
            
            {/* Specs Accordion */}
            <div>
              <button
                onClick={() => setOpenAccordion(openAccordion === 'specs' ? null : 'specs')}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/50 flex items-center justify-between text-slate-950 font-bold border-b border-slate-200 cursor-pointer"
              >
                <span>SPECIFICATIONS & SCALE DETAILS</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${openAccordion === 'specs' ? 'rotate-90 text-orange-600' : ''}`} />
              </button>
              {openAccordion === 'specs' && (
                <div className="p-4 bg-white border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 font-medium font-sans">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between border-b border-slate-50 pb-1.5">
                      <span className="text-slate-400 uppercase font-semibold text-[10px]">{key}</span>
                      <span className="font-bold text-slate-800">{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Warranty Accordion */}
            <div>
              <button
                onClick={() => setOpenAccordion(openAccordion === 'warranty' ? null : 'warranty')}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/50 flex items-center justify-between text-slate-950 font-bold border-b border-slate-200 cursor-pointer"
              >
                <span>WARRANTY & PARTS SUPPORT</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${openAccordion === 'warranty' ? 'rotate-90 text-orange-600' : ''}`} />
              </button>
              {openAccordion === 'warranty' && (
                <div className="p-4 bg-white border-b border-slate-200 text-xs text-slate-600 leading-relaxed font-sans font-medium">
                  <p>All of our micro RC hobby products come with our signature <strong>1-Year Structural & Mechanical Warranty</strong>. This covers any issues with gears, motors, internal gyroscope circuitry, or transmitters under normal operating conditions.</p>
                  <p className="mt-2 text-[10px] text-slate-400 font-semibold">NOTE: Battery depletion or chassis scrapes from high falls are not covered, but we provide cheap official replacement batteries & shells.</p>
                </div>
              )}
            </div>

            {/* Shipping Accordion */}
            <div>
              <button
                onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/50 flex items-center justify-between text-slate-950 font-bold cursor-pointer"
              >
                <span>SHIPPING & CASH ON DELIVERY (COD)</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${openAccordion === 'shipping' ? 'rotate-90 text-orange-600' : ''}`} />
              </button>
              {openAccordion === 'shipping' && (
                <div className="p-4 bg-white text-xs text-slate-600 leading-relaxed font-sans font-medium">
                  <p>We process all orders within 24 hours of receipt. Standard express shipping takes <strong>3 to 5 business days</strong> to reach most major metro regions.</p>
                  <p className="mt-2"><strong>Cash on Delivery (COD)</strong> is fully supported! You will receive a quick verification call or message from our team to confirm your street address before your package leaves our warehouse.</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Product Long Description details */}
      <section className="mt-16 border-t border-slate-100 pt-10" id="product-long-details">
        <h3 className="font-display font-black text-xl text-slate-950 uppercase mb-5 tracking-tight">Product Overview</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 sm:p-8 text-xs sm:text-sm text-slate-700 leading-relaxed max-w-4xl font-sans flex flex-col gap-4 font-medium">
          {product.description.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          
          <h4 className="font-bold text-slate-950 uppercase mt-4 text-xs tracking-wider">Product Highlights & Packing List</h4>
          <ul className="list-disc list-inside space-y-2 pl-2 text-xs">
            {product.features.map((feat, i) => (
              <li key={i}>{feat}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Customer Reviews submission & panel list */}
      <section className="mt-16 border-t border-slate-100 pt-10 text-left" id="customer-reviews-tab">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <h3 className="font-display font-black text-xl text-slate-950 uppercase tracking-tight">Hobbyist Reviews ({reviewsList.length})</h3>
            <span className="text-xs text-slate-500">Verified buyers share their experiences</span>
          </div>

          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase transition-colors cursor-pointer"
          >
            {showReviewForm ? 'Cancel Form' : 'Write a Review'}
          </button>
        </div>

        {/* Dynamic review addition form */}
        {showReviewForm && (
          <form onSubmit={handleAddReviewSubmit} className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col gap-4 max-w-xl mb-8 animate-fade-in-up">
            <h4 className="text-sm font-bold text-slate-900 uppercase">Write a Customer Review</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Your Name *</label>
                <input
                  type="text"
                  placeholder="e.g. David J."
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-xs focus:outline-none"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Star Rating *</label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-xs focus:outline-none font-bold"
                >
                  <option value={5}>5 Stars (Excellent)</option>
                  <option value={4}>4 Stars (Very Good)</option>
                  <option value={3}>3 Stars (Average)</option>
                  <option value={2}>2 Stars (Below average)</option>
                  <option value={1}>1 Star (Poor)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Review Title *</label>
              <input
                type="text"
                placeholder="Summarize your experience..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-xs focus:outline-none"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Review Content *</label>
              <textarea
                placeholder="Share your review details. Is the drift gyro perfect? How fast does it charge?"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-3 text-xs focus:outline-none h-24"
                required
              />
            </div>

            <button 
              type="submit" 
              className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold uppercase cursor-pointer w-fit"
            >
              Submit Review
            </button>
          </form>
        )}

        {reviewSuccessMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4 text-xs font-bold mb-6 animate-fade-in-up">
            ✓ THANK YOU! Your customer review was verified and appended below successfully.
          </div>
        )}

        {/* List of active reviews */}
        <div className="flex flex-col gap-5 max-w-4xl" id="reviews-list-grid">
          {reviewsList.map((rev) => (
            <div key={rev.id} className="border-b border-slate-100 pb-5 text-xs sm:text-sm text-left flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 fill-current ${i < rev.rating ? 'text-amber-400' : 'text-slate-200'}`} />
                  ))}
                </div>
                <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Verified Buyer</span>
              </div>
              
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-slate-900 text-sm leading-tight">{rev.title}</h4>
                <span className="text-[11px] text-slate-400">by {rev.author} on {rev.date}</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-sans">{rev.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Section */}
      <section className="mt-20 border-t border-slate-100 pt-10 text-center" id="related-products-block">
        <div className="flex flex-col items-center gap-2 mb-10">
          <span className="text-xs font-extrabold text-orange-600 tracking-widest uppercase">DISCOVER MORE</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">RELATED PRODUCTS</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Pair your speedster with other microscopic machines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedProducts.map((p) => {
            const discPercent = Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100);
            return (
              <div 
                key={p.id}
                onClick={() => handleRelatedClick(p.handle)}
                className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-lg transition cursor-pointer p-4 text-left flex flex-col justify-between"
              >
                <div>
                  <img src={p.images[0]} alt={p.title} className="w-full aspect-video object-cover rounded-lg bg-slate-50" referrerPolicy="no-referrer" />
                  <h4 className="font-display font-bold text-sm text-slate-900 mt-3 hover:text-red-600 transition-colors line-clamp-1">{p.title}</h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-xs font-bold text-slate-950">₹{p.price.toLocaleString('en-IN')}</span>
                    <span className="text-[10px] text-slate-400 line-through font-sans">₹{p.compareAtPrice.toLocaleString('en-IN')}</span>
                    <span className="text-[9px] text-red-600 font-bold uppercase">Save {discPercent}%</span>
                  </div>
                </div>
                <button className="w-full mt-4 bg-slate-50 group-hover:bg-slate-900 border border-slate-200 text-slate-800 text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg text-center transition">
                  View Product Details
                </button>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
