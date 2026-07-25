import React from 'react';
import { Phone, Mail, MessageSquare } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-white">
      <div className="bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black border border-emerald-800/80 rounded-3xl p-8 text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl font-black">Contact Customer Care</h1>
        <p className="text-xs text-neutral-300">We are available 6:00 AM to 11:00 PM every day for express assistance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-6 text-center space-y-2">
          <Phone className="w-8 h-8 text-emerald-400 mx-auto" />
          <h3 className="font-bold text-white text-sm">Toll Free Hotline</h3>
          <p className="text-xs text-neutral-400">1800-446-446</p>
        </div>

        <div className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-6 text-center space-y-2">
          <MessageSquare className="w-8 h-8 text-emerald-400 mx-auto" />
          <h3 className="font-bold text-white text-sm">WhatsApp Care</h3>
          <p className="text-xs text-neutral-400">+91 98765 43210</p>
        </div>

        <div className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-6 text-center space-y-2">
          <Mail className="w-8 h-8 text-amber-400 mx-auto" />
          <h3 className="font-bold text-white text-sm">Email Support</h3>
          <p className="text-xs text-neutral-400">support@igoproteincuts.com</p>
        </div>
      </div>
    </div>
  );
};
