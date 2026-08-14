import React from 'react';
import { CartItem } from '../types';
import { X, Plus, Minus, Trash2, ArrowRight, Sparkles, Layers } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onOpenSampleKit: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onOpenSampleKit
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const sampleItems = items.filter((i) => i.type === 'swatch');
  const garmentItems = items.filter((i) => i.type === 'product');
  const freeShippingThreshold = 300;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#141311]/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF9F6] shadow-2xl flex flex-col border-l border-[#E5E0D8]">
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#EBE6DE] flex items-center justify-between bg-[#FAF9F6]">
            <div className="flex items-baseline gap-2">
              <h2 className="font-serif text-2xl text-[#1A1A1A] font-semibold">Your Bag</h2>
              <span className="text-xs font-mono text-[#787167]">
                ({items.reduce((sum, item) => sum + item.quantity, 0)} items)
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#787167] hover:text-[#1A1A1A] hover:bg-[#EFECE6] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free shipping progress bar */}
          <div className="bg-[#F3EFE8] px-6 py-3 border-b border-[#EBE6DE] text-xs">
            {subtotal >= freeShippingThreshold ? (
              <div className="flex items-center gap-2 text-[#47663B] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>You have unlocked complimentary express insured shipping.</span>
              </div>
            ) : (
              <div>
                <p className="text-[#59544D] mb-1.5">
                  Add <strong className="text-[#1A1A1A]">${(freeShippingThreshold - subtotal).toFixed(2)}</strong> more for free express shipping.
                </p>
                <div className="w-full bg-[#E5DFD4] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#C9A96E] h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F0ECE4] text-[#8C8275] flex items-center justify-center mx-auto">
                  <Layers className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl text-[#1A1A1A]">Your bag is currently empty</h3>
                <p className="text-xs text-[#787167] max-w-xs mx-auto">
                  Explore our tactile fabric lab swatches or browse our timeless bespoke tailoring collections.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onOpenSampleKit();
                  }}
                  className="bg-[#1A1A1A] text-[#FAF9F6] text-xs font-mono uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-[#333] transition-colors cursor-pointer"
                >
                  Order Fabric Swatches ($15)
                </button>
              </div>
            ) : (
              <>
                {/* Garments section if present */}
                {garmentItems.length > 0 && (
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8C8275]">
                      Garments & Tailoring
                    </span>
                    {garmentItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-xl p-3.5 border border-[#EBE6DE] shadow-xs flex gap-3.5 relative"
                      >
                        <div className="relative w-20 h-24 rounded-lg overflow-hidden bg-[#F0ECE4] shrink-0 border border-[#E8E3DA]">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute top-1 right-1 bg-[#1A1A1A] text-[#FAF9F6] text-[10px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center">
                            {item.quantity}
                          </span>
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-serif text-base text-[#1A1A1A] font-semibold leading-tight">
                              {item.title}
                            </h4>
                            <p className="text-xs text-[#787167] mt-0.5">{item.subtitle}</p>
                            <div className="flex items-center gap-2 mt-1.5 text-[11px] font-mono text-[#5A544C]">
                              {item.color && (
                                <span className="bg-[#F3EFE9] px-2 py-0.5 rounded border border-[#E5DFD4]">
                                  {item.color}
                                </span>
                              )}
                              {item.size && (
                                <span className="bg-[#F3EFE9] px-2 py-0.5 rounded border border-[#E5DFD4]">
                                  Size: {item.size}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F5F2EC]">
                            <div className="flex items-center border border-[#E2DDD3] rounded-lg overflow-hidden bg-[#FAF9F6]">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="p-1 hover:bg-[#EBE6DE] text-[#5A544C] transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-mono font-medium">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="p-1 hover:bg-[#EBE6DE] text-[#5A544C] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-serif text-base font-semibold text-[#1A1A1A]">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="absolute top-2.5 right-2.5 text-[#A69E92] hover:text-[#933] transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Fabric Swatches section */}
                {sampleItems.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8C8275]">
                        Fabric Lab Swatches
                      </span>
                      <span className="text-[11px] text-[#C9A96E] font-medium">
                        Tactile Evaluation Kit
                      </span>
                    </div>

                    {sampleItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#FDFBF7] rounded-xl p-3 border border-[#EAE3D7] flex gap-3 relative"
                      >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#EAE5DC] shrink-0 border border-[#DDD6C8]">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute top-0.5 right-0.5 bg-[#C9A96E] text-[#141311] text-[9px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center">
                            {item.quantity}
                          </span>
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-mono uppercase bg-[#ECE6DB] text-[#4A453E] px-1.5 py-0.5 rounded">
                                {item.code || 'SWATCH'}
                              </span>
                              <h4 className="font-serif text-sm text-[#1A1A1A] font-semibold">
                                {item.title}
                              </h4>
                            </div>
                            <p className="text-[11px] text-[#787167] mt-0.5">{item.subtitle}</p>
                          </div>

                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[11px] text-[#787167]">
                              ${item.price.toFixed(2)} / swatch
                            </span>
                            <span className="font-serif text-sm font-semibold text-[#1A1A1A]">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="absolute top-2 right-2 text-[#A69E92] hover:text-[#933] transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Fabric Kit Callout inside cart */}
            {items.length > 0 && sampleItems.length === 0 && (
              <div className="bg-[#F2ECE1] border border-[#DDD5C5] rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] flex items-center justify-center shrink-0 border border-[#DDD6C8]">
                  <Sparkles className="w-5 h-5 text-[#C9A96E]" />
                </div>
                <div className="flex-1 text-xs">
                  <p className="font-semibold text-[#1A1A1A]">Unsure about the texture?</p>
                  <p className="text-[#706A5F] text-[11px]">Add fabric swatches to test drape & weight at home.</p>
                </div>
                <button
                  onClick={onOpenSampleKit}
                  className="text-xs font-mono uppercase font-semibold text-[#8C6D37] hover:underline underline-offset-2 shrink-0 cursor-pointer"
                >
                  Add Swatches →
                </button>
              </div>
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#EBE6DE] bg-[#FAF9F6] space-y-4">
              <div className="space-y-1.5 text-xs text-[#5A544C]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-sm text-[#1A1A1A] font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-mono text-[#787167]">
                    {subtotal >= freeShippingThreshold ? 'FREE' : 'Calculated at checkout'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Taxes</span>
                  <span className="font-mono text-[#787167]">${(subtotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EBE6DE] text-base text-[#1A1A1A]">
                  <span className="font-serif font-semibold">Total</span>
                  <span className="font-serif font-bold">${(subtotal + (subtotal >= freeShippingThreshold ? 0 : 15) + subtotal * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="w-full bg-[#1A1A1A] hover:bg-[#33312E] text-[#FAF9F6] py-3.5 px-6 rounded-xl font-medium text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer group"
                id="cart-proceed-checkout-btn"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[11px] text-center text-[#8C8275]">
                🔒 256-Bit Encrypted Checkout • Complimentary 30-Day Returns
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
