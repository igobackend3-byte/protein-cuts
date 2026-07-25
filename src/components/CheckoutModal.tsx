import React, { useState } from 'react';
import { X, MapPin, Clock, CreditCard, ShieldCheck, ArrowRight, Smartphone, Wallet, Truck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SavedAddress, Order } from '../types';
import { StoreService } from '../lib/storage';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onOrderSuccess
}) => {
  const userProfile = StoreService.getUserProfile();
  const cart = StoreService.getCart();

  const [addresses] = useState<SavedAddress[]>(userProfile.addresses);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(userProfile.addresses[0]?.id || '');
  const [selectedSlot, setSelectedSlot] = useState<string>('Express 30 Mins (Chilled Insulation)');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit/Debit Card' | 'Net Banking' | 'iGO Wallet' | 'Cash on Delivery'>('UPI');
  const [upiId, setUpiId] = useState('');
  const [isPlacing, setIsPlacing] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.selectedWeight.price * item.quantity, 0);
  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 39;
  const tax = Math.round(subtotal * 0.05);
  const totalAmount = subtotal + deliveryFee + tax;

  const deliverySlots = [
    { id: 'express', label: 'Express 30 Mins (Chilled Insulation)', type: 'express' },
    { id: 'morn', label: 'Tomorrow Morning (07:00 AM - 09:00 AM)', type: 'standard' },
    { id: 'aft', label: 'Tomorrow Afternoon (12:00 PM - 02:00 PM)', type: 'standard' },
    { id: 'eve', label: 'Tomorrow Evening (06:00 PM - 08:00 PM)', type: 'standard' }
  ];

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsPlacing(true);

    const activeAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

    setTimeout(() => {
      const placedOrder = StoreService.placeOrder({
        customerName: userProfile.name,
        customerEmail: userProfile.email,
        customerPhone: userProfile.phone,
        shippingAddress: activeAddress,
        items: cart,
        subtotal,
        discountAmount: 0,
        deliveryFee,
        tax,
        totalAmount,
        paymentMethod,
        paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
        status: 'Placed',
        deliverySlot: selectedSlot
      });

      // Clear Cart
      StoreService.saveCart([]);

      // Trigger Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      setIsPlacing(false);
      onClose();
      onOrderSuccess(placedOrder);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl max-w-2xl w-full text-white overflow-hidden relative shadow-2xl my-auto">
        {/* Header */}
        <div className="p-4 border-b border-emerald-900 flex items-center justify-between bg-black">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h2 className="text-base font-bold text-white">Express Checkout • iGO Protein Cuts</h2>
          </div>
          <button onClick={onClose} className="p-2 text-neutral-400 hover:text-white transition cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handlePlaceOrder} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {/* Section 1: Delivery Address */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" /> 1. Select Delivery Address
            </h3>

            <div className="grid grid-cols-1 gap-2">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition flex items-start gap-3 ${
                    selectedAddressId === addr.id
                      ? 'bg-emerald-950/90 border-emerald-500 text-white'
                      : 'bg-black/60 border-emerald-900 text-neutral-400 hover:text-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddressId === addr.id}
                    onChange={() => setSelectedAddressId(addr.id)}
                    className="mt-1 accent-emerald-500"
                  />
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span>{addr.name} ({addr.type})</span>
                      {addr.isDefault && <span className="bg-emerald-900 text-emerald-300 text-[9px] px-2 py-0.2 rounded">DEFAULT</span>}
                    </div>
                    <div className="text-[11px] text-neutral-300 mt-0.5">
                      {addr.flatNo}, {addr.street}, {addr.landmark}, {addr.city} - {addr.pincode}
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">Phone: {addr.phone}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Delivery Slot */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" /> 2. Delivery Time Slot
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {deliverySlots.map((slot) => (
                <button
                  type="button"
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot.label)}
                  className={`p-3 rounded-xl border text-left text-xs transition cursor-pointer ${
                    selectedSlot === slot.label
                      ? 'bg-emerald-950/90 border-emerald-500 text-white font-bold'
                      : 'bg-black/60 border-emerald-900 text-neutral-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    {slot.type === 'express' && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />}
                    <span>{slot.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Payment Method */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-emerald-400" /> 3. Select Payment Method
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'UPI', label: 'UPI (GPay / PhonePe / Paytm)', icon: Smartphone },
                { id: 'Credit/Debit Card', label: 'Card Payment', icon: CreditCard },
                { id: 'iGO Wallet', label: `iGO Wallet (₹${userProfile.iGOWalletBalance})`, icon: Wallet },
                { id: 'Cash on Delivery', label: 'Cash / Pay on Delivery', icon: ShieldCheck }
              ].map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    type="button"
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between gap-2 transition cursor-pointer ${
                      paymentMethod === method.id
                        ? 'bg-emerald-950/90 border-emerald-500 text-white font-bold'
                        : 'bg-black/60 border-emerald-900 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-emerald-400" />
                    <span className="text-xs">{method.label}</span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'UPI' && (
              <div className="mt-3 bg-black/60 border border-emerald-900 rounded-xl p-3">
                <label className="block text-xs text-neutral-300 font-semibold mb-1">Enter VPA / UPI ID</label>
                <input
                  type="text"
                  placeholder="username@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full bg-black border border-emerald-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Order Summary & Pay Button */}
          <div className="pt-4 border-t border-emerald-900 bg-black/60 -mx-6 -mb-6 p-6">
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="text-neutral-300 font-semibold">Total Payable Amount</span>
              <span className="text-xl font-black text-[#0F7B3A] bg-emerald-950 px-3 py-1 rounded-lg border border-emerald-800">₹{totalAmount}</span>
            </div>

            <button
              type="submit"
              disabled={isPlacing}
              className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-black py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-950"
            >
              {isPlacing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Securing Order & Cold Chain Booking...
                </>
              ) : (
                <>
                  Confirm & Pay ₹{totalAmount} <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
