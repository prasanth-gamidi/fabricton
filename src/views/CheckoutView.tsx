import React, { useState } from 'react';
import { CartItem, ShippingAddress, ViewScreen } from '../types';
import { Check, ShieldCheck, ArrowLeft, ArrowRight, Lock, CreditCard, Sparkles, Truck, CheckCircle2 } from 'lucide-react';

interface CheckoutViewProps {
  cartItems: CartItem[];
  onNavigate: (view: ViewScreen) => void;
  onClearCart: () => void;
  onOrderSuccess: (orderId: string) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  onNavigate,
  onClearCart,
  onOrderSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<2 | 3 | 4 | 5>(2); // 1 is Cart, 2 is Address, 3 is Shipping, 4 is Payment, 5 is Success
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [discountError, setDiscountError] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'white-glove'>('standard');

  const [address, setAddress] = useState<ShippingAddress>({
    firstName: 'Eleanor',
    lastName: 'Vance',
    company: 'Atelier Design Studio',
    address: '742 Evergreen Terrace',
    apartment: 'Suite 4B',
    country: 'United States',
    city: 'New York',
    postalCode: '10012',
    phone: '+1 (555) 234-8900',
    saveInfo: true
  });

  // Calculate pricing
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const shippingCost = shippingMethod === 'express' ? 25 : shippingMethod === 'white-glove' ? 50 : (subtotal >= 300 ? 0 : 15);
  const estimatedTax = (subtotal - discountAmount) * 0.08875;
  const total = subtotal - discountAmount + shippingCost + estimatedTax;

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountCode.trim().toUpperCase() === 'ETHOS10' || discountCode.trim().toUpperCase() === 'SAMPLE10') {
      setAppliedDiscount(0.1);
      setDiscountError('');
    } else {
      setDiscountError('Invalid code. Try "ETHOS10" for 10% off.');
    }
  };

  const handleCompleteOrder = () => {
    const orderId = `ETH-${Math.floor(100000 + Math.random() * 900000)}`;
    onClearCart();
    setCurrentStep(5);
    onOrderSuccess(orderId);
  };

  if (currentStep === 5) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6 animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-[#EBF3E8] text-[#3B6634] flex items-center justify-center mx-auto border border-[#CDE3C6]">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#8C6D37]">
          Order Confirmed • ETH-849281-US
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] font-semibold">
          Thank you for your commission, {address.firstName}.
        </h1>
        <p className="text-sm text-[#736C61] max-w-md mx-auto leading-relaxed">
          Your order has been recorded in the Atelier Archive. If you ordered fabric swatches, they are currently being cut and prepared for dispatch.
        </p>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('sample-tracking')}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#1A1A1A] text-[#FAF9F6] rounded-xl text-xs uppercase tracking-wider font-semibold cursor-pointer hover:bg-[#333]"
          >
            Track Fabric Samples Timeline →
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="w-full sm:w-auto px-8 py-3.5 bg-white border border-[#D5CEC2] text-[#1A1A1A] rounded-xl text-xs uppercase tracking-wider font-semibold cursor-pointer hover:bg-[#FAF7F2]"
          >
            Return to Atelier Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* 1. TOP PROGRESS TRACKER matching Screenshot 5 */}
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#E0DACF] -translate-y-1/2 z-0" />

          {/* Step 1: Cart (Checked) */}
          <div className="relative z-10 flex flex-col items-center gap-1.5 bg-[#FAF9F6] px-3">
            <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-xs font-mono font-bold">
              <Check className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-mono uppercase text-[#736C61]">1. Cart</span>
          </div>

          {/* Step 2: Address (Active) */}
          <div className="relative z-10 flex flex-col items-center gap-1.5 bg-[#FAF9F6] px-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                currentStep >= 2
                  ? 'bg-[#1A1A1A] text-white ring-4 ring-[#1A1A1A]/10'
                  : 'bg-[#E5DFD4] text-[#736C61]'
              }`}
            >
              {currentStep > 2 ? <Check className="w-4 h-4" /> : '2'}
            </div>
            <span className={`text-[11px] font-mono uppercase ${currentStep === 2 ? 'text-[#1A1A1A] font-bold' : 'text-[#736C61]'}`}>
              2. Address
            </span>
          </div>

          {/* Step 3: Shipping */}
          <div className="relative z-10 flex flex-col items-center gap-1.5 bg-[#FAF9F6] px-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                currentStep >= 3
                  ? 'bg-[#1A1A1A] text-white ring-4 ring-[#1A1A1A]/10'
                  : 'bg-[#E5DFD4] text-[#736C61]'
              }`}
            >
              {currentStep > 3 ? <Check className="w-4 h-4" /> : '3'}
            </div>
            <span className={`text-[11px] font-mono uppercase ${currentStep === 3 ? 'text-[#1A1A1A] font-bold' : 'text-[#736C61]'}`}>
              3. Shipping
            </span>
          </div>

          {/* Step 4: Payment */}
          <div className="relative z-10 flex flex-col items-center gap-1.5 bg-[#FAF9F6] px-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                currentStep >= 4
                  ? 'bg-[#1A1A1A] text-white ring-4 ring-[#1A1A1A]/10'
                  : 'bg-[#E5DFD4] text-[#736C61]'
              }`}
            >
              4
            </div>
            <span className={`text-[11px] font-mono uppercase ${currentStep === 4 ? 'text-[#1A1A1A] font-bold' : 'text-[#736C61]'}`}>
              4. Payment
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main 2-Column Checkout Grid matching Screenshot 5 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Form Steps */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E3DA] shadow-xs space-y-6">
          {/* STEP 2: Address Form */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  Shipping Address
                </h2>
                <p className="text-xs text-[#736C61] mt-1">
                  Specify destination for your commissioned garments and lab sample packets.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                {/* Names */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-mono uppercase text-[#736C61] text-[10px]">First Name</label>
                    <input
                      type="text"
                      value={address.firstName}
                      onChange={(e) => setAddress({ ...address, firstName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono uppercase text-[#736C61] text-[10px]">Last Name</label>
                    <input
                      type="text"
                      value={address.lastName}
                      onChange={(e) => setAddress({ ...address, lastName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                    />
                  </div>
                </div>

                {/* Company */}
                <div className="space-y-1">
                  <label className="font-mono uppercase text-[#736C61] text-[10px]">Company (Optional)</label>
                  <input
                    type="text"
                    value={address.company}
                    onChange={(e) => setAddress({ ...address, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                  />
                </div>

                {/* Street Address */}
                <div className="space-y-1">
                  <label className="font-mono uppercase text-[#736C61] text-[10px]">Address</label>
                  <input
                    type="text"
                    value={address.address}
                    onChange={(e) => setAddress({ ...address, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                  />
                </div>

                {/* Apt / Suite */}
                <div className="space-y-1">
                  <label className="font-mono uppercase text-[#736C61] text-[10px]">Apartment, Suite, etc. (Optional)</label>
                  <input
                    type="text"
                    value={address.apartment}
                    onChange={(e) => setAddress({ ...address, apartment: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                  />
                </div>

                {/* Country, City, Postal Code */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="font-mono uppercase text-[#736C61] text-[10px]">Country</label>
                    <select
                      value={address.country}
                      onChange={(e) => setAddress({ ...address, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6] cursor-pointer"
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Italy">Italy</option>
                      <option value="France">France</option>
                      <option value="Japan">Japan</option>
                      <option value="Canada">Canada</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono uppercase text-[#736C61] text-[10px]">City</label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono uppercase text-[#736C61] text-[10px]">Postal Code</label>
                    <input
                      type="text"
                      value={address.postalCode}
                      onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="font-mono uppercase text-[#736C61] text-[10px]">Phone Number</label>
                  <input
                    type="tel"
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] focus:border-[#1A1A1A] focus:outline-none bg-[#FAF9F6]"
                  />
                </div>

                {/* Save info checkbox */}
                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-[#5E574E]">
                    <input
                      type="checkbox"
                      checked={address.saveInfo}
                      onChange={(e) => setAddress({ ...address, saveInfo: e.target.checked })}
                      className="accent-[#1A1A1A] w-4 h-4 rounded"
                    />
                    <span>Save this information for next time</span>
                  </label>
                </div>
              </div>

              {/* Navigation Action Buttons matching Screenshot 5 */}
              <div className="pt-6 border-t border-[#EBE6DE] flex items-center justify-between">
                <button
                  onClick={() => onNavigate('marketplace')}
                  className="text-xs font-mono uppercase text-[#736C61] hover:text-[#1A1A1A] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Cart</span>
                </button>

                <button
                  onClick={() => setCurrentStep(3)}
                  className="bg-[#1A1A1A] hover:bg-[#33312E] text-[#FAF9F6] px-7 py-3 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Continue to Shipping</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Shipping Method Selection */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  Shipping Method
                </h2>
                <p className="text-xs text-[#736C61] mt-1">
                  Deliver to: {address.address}, {address.city}, {address.postalCode}
                </p>
              </div>

              <div className="space-y-3 text-xs">
                {[
                  {
                    id: 'standard',
                    title: 'Insured Atelier Standard',
                    time: '3-5 Business Days (Fabric samples dispatched within 24h)',
                    price: subtotal >= 300 ? 'FREE' : '$15.00'
                  },
                  {
                    id: 'express',
                    title: 'Priority Air Express',
                    time: '1-2 Business Days via DHL Signature Courier',
                    price: '$25.00'
                  },
                  {
                    id: 'white-glove',
                    title: 'White-Glove Garment Fitting Dispatch',
                    time: 'Scheduled delivery with bespoke garment bag & wooden hangers',
                    price: '$50.00'
                  }
                ].map((method) => (
                  <label
                    key={method.id}
                    onClick={() => setShippingMethod(method.id as any)}
                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingMethod === method.id
                        ? 'border-[#1A1A1A] bg-[#FAF8F4] ring-2 ring-[#1A1A1A]/10'
                        : 'border-[#E5E0D8] hover:border-[#CCC4B6]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shippingMethod"
                        checked={shippingMethod === method.id}
                        onChange={() => setShippingMethod(method.id as any)}
                        className="accent-[#1A1A1A] w-4 h-4"
                      />
                      <div>
                        <strong className="text-sm font-serif text-[#1A1A1A] block">{method.title}</strong>
                        <span className="text-[#736C61] text-[11px]">{method.time}</span>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-sm text-[#1A1A1A]">{method.price}</span>
                  </label>
                ))}
              </div>

              <div className="pt-6 border-t border-[#EBE6DE] flex items-center justify-between">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="text-xs font-mono uppercase text-[#736C61] hover:text-[#1A1A1A] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Address</span>
                </button>

                <button
                  onClick={() => setCurrentStep(4)}
                  className="bg-[#1A1A1A] hover:bg-[#33312E] text-[#FAF9F6] px-7 py-3 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Payment */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  Payment Method
                </h2>
                <p className="text-xs text-[#736C61] mt-1">
                  All transactions are secure and encrypted.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-[#1A1A1A] bg-[#FAF8F4] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-semibold text-sm flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#8C6D37]" />
                      Credit Card
                    </span>
                    <div className="flex gap-1">
                      <span className="font-mono text-[9px] bg-white px-2 py-0.5 rounded border border-[#E0DACF]">VISA</span>
                      <span className="font-mono text-[9px] bg-white px-2 py-0.5 rounded border border-[#E0DACF]">MC</span>
                      <span className="font-mono text-[9px] bg-white px-2 py-0.5 rounded border border-[#E0DACF]">AMEX</span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <input
                      type="text"
                      placeholder="Card Number (e.g. 4242 •••• •••• 4242)"
                      defaultValue="4242 8812 9012 3456"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] font-mono bg-white"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        defaultValue="08 / 28"
                        className="px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] font-mono bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Security CVC"
                        defaultValue="891"
                        className="px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] font-mono bg-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#EBE6DE] flex items-center justify-between">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="text-xs font-mono uppercase text-[#736C61] hover:text-[#1A1A1A] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Shipping</span>
                </button>

                <button
                  onClick={handleCompleteOrder}
                  id="checkout-pay-btn"
                  className="bg-[#C9A96E] hover:bg-[#B39359] text-[#141311] px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Lock className="w-4 h-4" />
                  <span>Authorize & Pay ${total.toFixed(2)}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: ORDER SUMMARY matching Screenshot 5 */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E3DA] shadow-xs space-y-6">
          <h3 className="font-serif text-xl font-semibold text-[#1A1A1A] pb-3 border-b border-[#EBE6DE]">
            Order Summary
          </h3>

          {/* Items with Badges matching Screenshot 5 */}
          <div className="space-y-4 divide-y divide-[#F2ECE1]">
            {cartItems.map((item) => (
              <div key={item.id} className="pt-4 first:pt-0 flex items-center gap-4">
                <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#F3EFE9] border border-[#E5DFD4] shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Badge with count matching screenshot */}
                  <span className="absolute top-1 right-1 bg-[#1A1A1A] text-[#FAF9F6] text-[10px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center border border-[#FAF9F6]">
                    {item.quantity}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-base font-semibold text-[#1A1A1A] truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#736C61]">
                    {item.type === 'product' ? (
                      <>Color: {item.color || 'Charcoal'} | Size: {item.size || 'M'}</>
                    ) : (
                      <>{item.code || 'SWATCH'} — Fabric Swatch</>
                    )}
                  </p>
                </div>

                <span className="font-serif font-bold text-base text-[#1A1A1A]">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Discount Code Form matching Screenshot 5 */}
          <form onSubmit={handleApplyDiscount} className="pt-4 border-t border-[#EBE6DE] space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Discount Code (e.g. ETHOS10)"
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-lg border border-[#D5CEC2] text-xs font-mono bg-[#FAF9F6] focus:outline-none focus:border-[#1A1A1A]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-mono uppercase rounded-lg transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {discountError && <p className="text-[11px] text-[#A33]">{discountError}</p>}
            {appliedDiscount > 0 && (
              <p className="text-[11px] text-[#3B6634] font-medium">✓ 10% Archive Privilege Discount Applied</p>
            )}
          </form>

          {/* Price Totals matching Screenshot 5 */}
          <div className="pt-4 border-t border-[#EBE6DE] space-y-2 text-xs text-[#5E574E]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-sm text-[#1A1A1A] font-semibold">${subtotal.toFixed(2)}</span>
            </div>

            {appliedDiscount > 0 && (
              <div className="flex justify-between text-[#3B6634]">
                <span>Privilege Code (10%)</span>
                <span className="font-mono font-semibold">-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-mono text-[#736C61]">
                {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Taxes</span>
              <span className="font-mono text-[#736C61]">${estimatedTax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between pt-3 border-t border-[#EBE6DE] text-base text-[#1A1A1A]">
              <span className="font-serif font-bold text-lg">Total</span>
              <span className="font-serif font-bold text-2xl">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-[#8C8275] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#8C6D37]" />
            <span>Complimentary 30-day returns on garments. Fabric sample fees credited back.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
