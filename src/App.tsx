import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import CollectionPage from './views/CollectionPage';
import BundlesPage from './views/BundlesPage';
import ProductPage from './views/ProductPage';
import CheckoutModal from './components/CheckoutModal';
import { 
  AboutPage, 
  FAQPage, 
  ContactPage, 
  ReturnsPolicyPage, 
  PrivacyPolicyPage, 
  ShippingPolicyPage,
  OrderTrackerPage
} from './views/InfoPages';
import { products } from './data/products';
import { CartItem, Product } from './types';

export default function App() {
  // Page view routers
  const [currentView, setCurrentView] = useState<string>('collection');
  const [selectedProductHandle, setSelectedProductHandle] = useState<string>('pocket-monster-4wd');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');

  // Cart State (stored in localStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const local = localStorage.getItem('pocket_rc_cart');
    return local ? JSON.parse(local) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0); // POCKET10 (0.1)

  useEffect(() => {
    localStorage.setItem('pocket_rc_cart', JSON.stringify(cart));
  }, [cart]);

  // Cart Add Actions
  const addToCart = (product: Product, variantIdx = 0) => {
    const variant = product.variants[variantIdx] || product.variants[0];
    
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.variant.id === variant.id
      );

      if (existingIdx > -1) {
        const newCart = [...prevCart];
        // Check stock boundaries
        const newQty = newCart[existingIdx].quantity + 1;
        if (newQty <= variant.stock) {
          newCart[existingIdx].quantity = newQty;
        }
        return newCart;
      } else {
        return [...prevCart, { product, variant, quantity: 1 }];
      }
    });

    setIsCartOpen(true);
  };

  // Cart Quantity Updates
  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.product.id === productId && item.variant.id === variantId) {
          // Check stock boundaries
          if (quantity <= item.variant.stock) {
            return { ...item, quantity };
          }
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && item.variant.id === variantId))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Find active product
  const activeProduct = products.find(p => p.handle === selectedProductHandle) || products[0];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between text-slate-900 font-sans selection:bg-red-600 selection:text-white" id="shopify-app-root">
      
      {/* 1. Universal Header navigation and search proxy */}
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        setSelectedProductHandle={setSelectedProductHandle}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={(q) => {
          setSearchQuery(q);
          setCurrentView('collection');
        }}
      />

      {/* 2. Main Page Router Stage */}
      <main className="flex-grow">
        {currentView === 'bundles' && (
          <BundlesPage 
            products={products}
            setCurrentView={setCurrentView}
            setSelectedProductHandle={setSelectedProductHandle}
            addToCart={addToCart}
          />
        )}

        {currentView === 'collection' && (
          <CollectionPage 
            products={products}
            setCurrentView={setCurrentView}
            setSelectedProductHandle={setSelectedProductHandle}
            addToCart={addToCart}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {currentView === 'product' && (
          <ProductPage 
            product={activeProduct}
            allProducts={products}
            setCurrentView={setCurrentView}
            setSelectedProductHandle={setSelectedProductHandle}
            addToCart={addToCart}
          />
        )}

        {currentView === 'about' && <AboutPage />}
        {currentView === 'faq' && <FAQPage />}
        {currentView === 'contact' && <ContactPage />}
        {currentView === 'returns' && <ReturnsPolicyPage />}
        {currentView === 'privacy' && <PrivacyPolicyPage />}
        {currentView === 'shipping' && <ShippingPolicyPage />}
        {currentView === 'tracking' && <OrderTrackerPage setCurrentView={setCurrentView} />}
        
        {currentView === 'checkout' && (
          <CheckoutModal 
            cart={cart}
            promoDiscount={promoDiscount}
            clearCart={clearCart}
            setCurrentView={setCurrentView}
          />
        )}
      </main>

      {/* 3. Floating WhatsApp Support widget */}
      <WhatsAppButton />

      {/* 4. Sliding Cart Drawer overlay */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        setCurrentView={setCurrentView}
        setPromoDiscount={setPromoDiscount}
        promoDiscount={promoDiscount}
      />

      {/* 5. Dawn theme responsive Footer */}
      <Footer setCurrentView={setCurrentView} />

    </div>
  );
}
