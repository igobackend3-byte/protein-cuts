import React, { useState, useEffect } from 'react';
import { X, Mic, MicOff } from 'lucide-react';

interface VoiceSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSearchQuery: (query: string) => void;
}

export const VoiceSearchModal: React.FC<VoiceSearchModalProps> = ({
  isOpen,
  onClose,
  onSearchQuery
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    if (isOpen) {
      setIsListening(true);
      // Simulate Web Speech API listening
      const timer = setTimeout(() => {
        const sampleVoiceQueries = [
          'Fresh mutton curry cut 1kg',
          'Boneless chicken breast for gym',
          'Seer fish vanjaram steaks',
          'Country chicken nattu kozhi'
        ];
        const randomQuery = sampleVoiceQueries[Math.floor(Math.random() * sampleVoiceQueries.length)];
        setTranscript(randomQuery);
        setIsListening(false);
      }, 2500);

      return () => clearTimeout(timer);
    } else {
      setIsListening(false);
      setTranscript('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl max-w-sm w-full text-white p-6 relative shadow-2xl text-center">
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-white cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-bold text-base text-white mb-2">Voice Search</h3>
        <p className="text-xs text-neutral-300 mb-6">
          {isListening ? 'Listening... Speak your item name' : 'Voice Recognized'}
        </p>

        {/* Animated Microphone Icon */}
        <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          {isListening && (
            <div className="absolute inset-0 bg-emerald-600/30 rounded-full animate-ping" />
          )}
          <div className="w-20 h-20 bg-[#0F7B3A] rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-950">
            {isListening ? <Mic className="w-10 h-10 animate-bounce" /> : <MicOff className="w-10 h-10" />}
          </div>
        </div>

        {transcript && (
          <div className="bg-black/60 border border-emerald-800 rounded-xl p-3 mb-4 text-xs font-semibold text-emerald-400">
            "{transcript}"
          </div>
        )}

        <button
          onClick={() => {
            if (transcript) {
              onSearchQuery(transcript);
              onClose();
            }
          }}
          disabled={isListening}
          className="w-full bg-[#0F7B3A] hover:bg-emerald-500 disabled:bg-neutral-800 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
        >
          {isListening ? 'Listening...' : 'Search Products'}
        </button>
      </div>
    </div>
  );
};
