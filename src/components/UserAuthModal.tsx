import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { StoreService } from '../lib/storage';

interface UserAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const UserAuthModal: React.FC<UserAuthModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [step, setStep] = useState<'phone' | 'otp' | 'success'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isSending, setIsSending] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setIsSending(true);
      setTimeout(() => {
        setIsSending(false);
        setStep('otp');
      }, 1000);
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 4) {
      setIsSending(true);
      setTimeout(() => {
        setIsSending(false);
        setStep('success');

        // Save session profile and login status
        const currentProfile = StoreService.getUserProfile();
        StoreService.saveUserProfile({
          ...currentProfile,
          phone: `+91 ${phone}`
        });
        StoreService.setLoggedIn(true);

        setTimeout(() => {
          onClose();
          onNavigate('/account');
        }, 800);
      }, 600);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl max-w-md w-full text-white p-6 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-white cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-[#0F7B3A] flex items-center justify-center font-black text-white text-sm">
            PC
          </div>
          <span className="text-sm font-black text-white">iGO PROTEIN CUTS</span>
        </div>

        {step === 'phone' && (
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Login or Create Account</h3>
            <p className="text-xs text-neutral-300 mb-6">
              Enter mobile number to receive 4-digit SMS OTP for express checkout and iGO Rewards.
            </p>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">Mobile Number</label>
                <div className="flex items-center bg-black border border-emerald-900 focus-within:border-emerald-500 rounded-xl overflow-hidden px-3">
                  <span className="text-xs font-bold text-emerald-400 border-r border-emerald-900 pr-2">+91</span>
                  <input
                    type="tel"
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-transparent px-3 py-2.5 text-xs text-white focus:outline-none font-medium"
                    maxLength={10}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-emerald-950"
              >
                {isSending ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send OTP <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-[10px] text-neutral-400">
              By continuing, you agree to iGO Protein Cuts Privacy Policy & Terms of Use.
            </div>
          </div>
        )}

        {step === 'otp' && (
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Enter Verification Code</h3>
            <p className="text-xs text-neutral-300 mb-6">
              SMS OTP sent to <strong className="text-white">+91 {phone}</strong>. (Use code: <strong>1234</strong>)
            </p>

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">4-Digit OTP</label>
                <input
                  type="text"
                  placeholder="1 2 3 4"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-black border border-emerald-900 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-center text-lg font-black text-white tracking-widest focus:outline-none"
                  maxLength={4}
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer shadow-lg shadow-emerald-950"
              >
                {isSending ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
                ) : (
                  'Verify & Continue'
                )}
              </button>
            </form>
          </div>
        )}

        {step === 'success' && (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-white">Login Successful!</h3>
            <p className="text-xs text-neutral-300">Redirecting to your iGO Profile...</p>
          </div>
        )}
      </div>
    </div>
  );
};
