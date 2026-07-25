import React, { useState, useEffect } from 'react';
import { Truck, CheckCircle2, PhoneCall, Clock, MapPin, AlertCircle, RefreshCw, ChevronLeft } from 'lucide-react';
import { Order } from '../types';
import { StoreService } from '../lib/storage';

interface LiveOrderTrackingProps {
  orderId: string;
  onBack: () => void;
}

export const LiveOrderTracking: React.FC<LiveOrderTrackingProps> = ({
  orderId,
  onBack
}) => {
  const [order, setOrder] = useState<Order | null>(() => {
    const orders = StoreService.getOrders();
    return orders.find((o) => o.id === orderId) || orders[0] || null;
  });

  useEffect(() => {
    const syncOrder = () => {
      const orders = StoreService.getOrders();
      const found = orders.find((o) => o.id === orderId) || orders[0];
      if (found) setOrder(found);
    };

    window.addEventListener('protein_cuts_orders_updated', syncOrder);
    return () => window.removeEventListener('protein_cuts_orders_updated', syncOrder);
  }, [orderId]);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 text-center text-white">
        <AlertCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold">Order Not Found</h2>
        <button onClick={onBack} className="mt-4 bg-[#0F7B3A] px-4 py-2 rounded-xl text-xs font-bold">
          Back to Home
        </button>
      </div>
    );
  }

  const steps = [
    { label: 'Order Confirmed', desc: 'Received & sent to Master Butcher', stepNum: 1 },
    { label: 'Freshly Cut & Inspected', desc: 'Dressed & vacuum sealed at 0-4°C', stepNum: 2 },
    { label: 'Out for Express Delivery', desc: 'Rider en route in thermal bag', stepNum: 3 },
    { label: 'Arrived at Doorstep', desc: 'Verify OTP & Enjoy fresh meal', stepNum: 4 }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-white space-y-6">
      {/* Back Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Account / Orders
        </button>

        <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> LIVE GPS FEED ACTIVE
        </div>
      </div>

      {/* Main Order Header Card */}
      <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-900/60 pb-4 mb-6">
          <div>
            <div className="text-xs text-neutral-400">Order Reference</div>
            <h1 className="text-xl font-black text-white tracking-tight">{order.orderNumber}</h1>
            <div className="text-xs text-neutral-400 mt-0.5">Placed on {new Date(order.createdAt).toLocaleTimeString()}</div>
          </div>

          <div className="bg-emerald-950/80 border border-emerald-700/60 px-4 py-2 rounded-2xl text-right">
            <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Delivery OTP</div>
            <div className="text-lg font-black text-white tracking-widest">{order.driverDetails?.otp || '4892'}</div>
          </div>
        </div>

        {/* Step Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative mb-6">
          {steps.map((s) => {
            const isDone = order.trackingStep >= s.stepNum;
            const isCurrent = order.trackingStep === s.stepNum;

            return (
              <div
                key={s.stepNum}
                className={`p-3 rounded-2xl border transition relative ${
                  isCurrent
                    ? 'bg-emerald-950/90 border-emerald-500 text-white shadow-lg shadow-emerald-950'
                    : isDone
                    ? 'bg-black/60 border-emerald-700/60 text-emerald-400'
                    : 'bg-black/40 border-emerald-900/60 text-neutral-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider">Step {s.stepNum}</span>
                  {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Clock className="w-4 h-4 text-neutral-500" />}
                </div>
                <h4 className="text-xs font-bold text-white mb-0.5">{s.label}</h4>
                <p className="text-[10px] text-neutral-300 line-clamp-2">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Driver Details Card */}
        {order.driverDetails && (
          <div className="bg-black/60 border border-emerald-900 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-lg">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">{order.driverDetails.name}</h4>
                <div className="text-xs text-neutral-300">
                  {order.driverDetails.vehicleNo} • ⭐ {order.driverDetails.rating} Delivery Executive
                </div>
              </div>
            </div>

            <a
              href={`tel:${order.driverDetails.phone}`}
              className="bg-[#0F7B3A] hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Call Rider ({order.driverDetails.phone})
            </a>
          </div>
        )}
      </div>

      {/* Simulated Live GPS Map Visualizer */}
      <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-6 relative overflow-hidden h-64 flex flex-col justify-between">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs text-white border border-emerald-800">
            <MapPin className="w-4 h-4 text-emerald-400 animate-bounce" />
            <span>Delivering to: {order.shippingAddress.flatNo}, {order.shippingAddress.street}</span>
          </div>
          <span className="text-xs text-emerald-300 font-bold bg-black/80 px-2.5 py-1 rounded-full border border-emerald-800">
            ETA: 12 Minutes
          </span>
        </div>

        {/* Route Animation Line */}
        <div className="relative z-10 my-auto flex items-center justify-between px-8">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-[#0F7B3A] text-white flex items-center justify-center font-bold text-xs">
              PC
            </div>
            <span className="text-[10px] text-neutral-400 mt-1">Dark Store</span>
          </div>

          <div className="flex-1 mx-4 h-1 bg-emerald-950 rounded-full relative overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-600 to-green-400 animate-pulse w-3/4" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-neutral-400 mt-1">Your Home</span>
          </div>
        </div>

        <div className="relative z-10 text-[11px] text-neutral-300 bg-black/60 p-2 rounded-xl text-center border border-emerald-900">
          ❄️ Thermal Insulated Cold Box keeps meat at 0°C - 4°C throughout transport.
        </div>
      </div>

      {/* Ordered Items Summary */}
      <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-6">
        <h3 className="font-bold text-white text-sm mb-4">Items in this Order</h3>
        <div className="space-y-3">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs py-2 border-b border-emerald-900/60 last:border-0">
              <div className="flex items-center gap-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div>
                  <div className="font-bold text-white">{item.product.name}</div>
                  <div className="text-[11px] text-neutral-400">{item.selectedWeight.label} × {item.quantity}</div>
                </div>
              </div>
              <div className="font-bold text-emerald-400">₹{item.selectedWeight.price * item.quantity}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
