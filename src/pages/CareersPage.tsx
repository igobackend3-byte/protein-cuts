import React from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';

export const CareersPage: React.FC = () => {
  const jobs = [
    { title: 'Master Butchery Specialist', location: 'Bengaluru / Hyderabad', type: 'Full-time' },
    { title: 'Cold Chain Logistics Manager', location: 'Chennai / Mumbai', type: 'Full-time' },
    { title: 'Growth & E-Commerce Lead', location: 'Bengaluru Head Office', type: 'Full-time' },
    { title: 'Customer Experience Concierge', location: 'Remote / Hybrid', type: 'Full-time' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-white space-y-8">
      <div className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-8 text-center space-y-2">
        <Briefcase className="w-10 h-10 text-emerald-400 mx-auto" />
        <h1 className="text-3xl font-black">Careers at iGO Protein Cuts</h1>
        <p className="text-xs text-neutral-300">Join the team reinventing fresh food logistics across India.</p>
      </div>

      <div className="space-y-3">
        {jobs.map((j, idx) => (
          <div key={idx} className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-sm">{j.title}</h3>
              <div className="text-xs text-neutral-400">{j.location} • {j.type}</div>
            </div>
            <button className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1 transition cursor-pointer">
              Apply Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
