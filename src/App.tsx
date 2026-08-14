import React, { useState } from 'react';
import { ViewScreen, CartItem, Product, FabricSwatch } from './types';
import { PRODUCTS, FABRIC_SWATCHES } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SampleKitModal } from './components/SampleKitModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { HomeView } from './views/HomeView';
import { FabricLabView } from './views/FabricLabView';
import { MarketplaceView } from './views/MarketplaceView';
import { ProductDetailView } from './views/ProductDetailView';
import { CheckoutView } from './views/CheckoutView';
import { SampleTrackingView } from './views/SampleTrackingView';
import { OurStoryView } from './views/OurStoryView';
import { Check, Sparkles, X } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewScreen>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('prod-oxford-essential');

  // Initial cart items matching the design mockups in Screenshot 5
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cart-1',
      type: 'product',
      itemId: 'prod-structured-wool-blazer',
      title: 'The Structured Wool Blazer',
      subtitle: 'Super 150s Merino Wool',
      price: 850,
      quantity: 1,
      color: 'Charcoal',
      size: 'M',
      image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cart-2',
      type: 'swatch',
      itemId: 'swatch-4',
      title: 'SILK-G-042',
      subtitle: 'Muted Gold Silk Crepe',
      price: 5,
      quantity: 3,
      code: 'SILK-G-042',
      image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80'
    }
  ]);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSampleKitOpen, setIsSampleKitOpen] = useState<boolean>(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddToCart = (product: Product, color: string, size: string) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.type === 'product' && item.itemId === product.id && item.color === color && item.size === size
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random()}`,
        type: 'product',
        itemId: product.id,
        title: product.name,
        subtitle: product.subtitle,
        price: product.price,
        quantity: 1,
        color,
        size,
        image: product.images.primary
      };
      setCartItems([...cartItems, newItem]);
    }
    showToast(`Added "${product.name}" (${color}, ${size}) to your bag.`);
    setIsCartOpen(true);
  };

  const handleAddSingleSwatch = (swatch: FabricSwatch) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.type === 'swatch' && item.itemId === swatch.id
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random()}`,
        type: 'swatch',
        itemId: swatch.id,
        title: swatch.code,
        subtitle: swatch.name,
        price: swatch.price,
        quantity: 1,
        code: swatch.code,
        image: swatch.image
      };
      setCartItems([...cartItems, newItem]);
    }
    showToast(`Added fabric swatch "${swatch.name} (${swatch.code})" to your bag.`);
    setIsCartOpen(true);
  };

  const handleAddSamplesToCart = (swatches: FabricSwatch[]) => {
    const newItems: CartItem[] = swatches.map((swatch) => ({
      id: `cart-${Date.now()}-${swatch.id}`,
      type: 'swatch',
      itemId: swatch.id,
      title: swatch.code,
      subtitle: swatch.name,
      price: 5,
      quantity: 1,
      code: swatch.code,
      image: swatch.image
    }));

    setCartItems([...cartItems, ...newItems]);
    showToast(`Added ${swatches.length} fabric swatches to your sample kit bag.`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      setCartItems(cartItems.filter((i) => i.id !== id));
    } else {
      setCartItems(cartItems.map((i) => (i.id === id ? { ...i, quantity: newQty } : i)));
    }
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter((i) => i.id !== id));
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: ViewScreen) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1A1A] font-sans antialiased">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-[#FAF9F6] px-5 py-3 rounded-xl shadow-2xl border border-[#3E3A33] flex items-center gap-3 text-xs animate-fadeIn">
          <div className="w-5 h-5 rounded-full bg-[#C9A96E] text-[#141311] flex items-center justify-center font-bold">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-[#A39C90] hover:text-[#FAF9F6] ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Global Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSampleKit={() => setIsSampleKitOpen(true)}
        activeSamplesCount={1}
        onSelectProduct={handleSelectProduct}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onOpenSampleKit={() => setIsSampleKitOpen(true)}
          />
        )}

        {currentView === 'fabric-lab' && (
          <FabricLabView
            onAddSingleSwatch={handleAddSingleSwatch}
            onOpenSampleKit={() => setIsSampleKitOpen(true)}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'marketplace' && (
          <MarketplaceView
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailView
            productId={selectedProductId}
            onAddToCart={handleAddToCart}
            onAddSwatchToCart={handleAddSingleSwatch}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
            onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cartItems={cartItems}
            onNavigate={handleNavigate}
            onClearCart={() => setCartItems([])}
            onOrderSuccess={(orderId) => {
              showToast(`Order #${orderId} commissioned successfully.`);
            }}
          />
        )}

        {currentView === 'sample-tracking' && (
          <SampleTrackingView
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onOpenSampleKit={() => setIsSampleKitOpen(true)}
          />
        )}

        {currentView === 'our-story' && (
          <OurStoryView
            onNavigate={handleNavigate}
            onOpenSampleKit={() => setIsSampleKitOpen(true)}
          />
        )}
      </main>

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          handleNavigate('checkout');
        }}
        onOpenSampleKit={() => {
          setIsCartOpen(false);
          setIsSampleKitOpen(true);
        }}
      />

      {/* Bespoke Sample Kit Modal */}
      <SampleKitModal
        isOpen={isSampleKitOpen}
        onClose={() => setIsSampleKitOpen(false)}
        onAddSamplesToCart={handleAddSamplesToCart}
      />

      {/* Sartorial Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSampleKit={() => setIsSampleKitOpen(true)}
      />
    </div>
  );
}
