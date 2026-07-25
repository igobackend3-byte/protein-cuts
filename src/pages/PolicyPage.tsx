import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-white space-y-8">
      <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-8 space-y-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" /> iGO Protein Cuts Policies & Terms
        </h1>

        <div className="space-y-6 text-xs text-neutral-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-white uppercase text-emerald-400">1. Cold Chain & Delivery Policy</h2>
            <p>
              Protein Cuts guarantees 30-minute express delivery in insulated cold bags. Freshness is strictly maintained at 0°C to 4°C. If any product is delivered above 8°C, we provide 100% instant refund or replacement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-white uppercase text-emerald-400">2. Refund & Return Guarantee</h2>
            <p>
              Due to food safety standards, raw meat products cannot be physically returned once accepted at doorstep. However, if you inspect any quality or freshness discrepancy upon receipt, notify our customer care team within 2 hours for instant refund to your iGO Wallet.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-white uppercase text-emerald-400">3. Privacy & Data Security</h2>
            <p>
              Your contact details, delivery addresses, and payment information are encrypted under SSL 256-bit protocol and never shared with third parties outside order fulfillment.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
