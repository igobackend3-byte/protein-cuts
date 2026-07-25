import React from 'react';
import { ShieldCheck, Award, Clock } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-white">
      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black border border-emerald-800/80 rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-4 shadow-2xl">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">iGO ECOSYSTEM BRAND</span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">The Protein Cuts Story</h1>
        <p className="text-xs sm:text-base text-neutral-300 leading-relaxed">
          Protein Cuts was born out of a single obsession: to eradicate chemical preservatives, antibiotics, and stale frozen meats from Indian households. As part of the prestigious iGO Groups ecosystem, we leverage technology, farm partnerships, and cold-chain logistics to deliver pure, fresh protein in 30 minutes.
        </p>
      </div>

      {/* Leadership & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-xs font-bold text-emerald-400 uppercase">QUALITY HYGIENE MANIFESTO</span>
          <h2 className="text-2xl font-black text-white">Founder & CEO Message</h2>
          <p className="text-xs text-neutral-300 leading-relaxed">
            "Meat shouldn't sit on open counters exposed to dirt and flies, nor should it be injected with water or steroids. At Protein Cuts, every single cut is dressed under temperature-controlled dark stores, subjected to 150+ lab checkpoints, and delivered in sealed thermal bags."
          </p>
          <div className="font-bold text-white text-sm pt-2">
            — iGO Executive Board & Master Butchery Team
          </div>
        </div>

        <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-6 space-y-4">
          <h3 className="font-bold text-white text-base">Key iGO Certifications</h3>
          <div className="space-y-3 text-xs text-neutral-300">
            <div className="flex items-center gap-3 bg-black/60 p-3 rounded-2xl border border-emerald-900">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <strong className="text-white block">FSSAI Certified Unit</strong>
                <span>License No. 10020042001928</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-black/60 p-3 rounded-2xl border border-emerald-900">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <strong className="text-white block">100% Halal & Antibiotic-Free</strong>
                <span>Strict ritual compliance and zero chemical residue guarantees</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-black/60 p-3 rounded-2xl border border-emerald-900">
              <Clock className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <strong className="text-white block">ISO 22000 Food Safety Standard</strong>
                <span>HACCP temperature monitoring from 0°C to 4°C throughout transport</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
