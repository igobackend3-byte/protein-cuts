import React, { useState } from 'react';
import { X, Sparkles, Search, ArrowRight, ChefHat } from 'lucide-react';
import { Product } from '../types';

interface AISearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export const AISearchModal: React.FC<AISearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  products
}) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<any | null>(null);

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/ai-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });

      const data = await res.json();
      if (data?.resultText) {
        try {
          // clean JSON string
          const cleaned = data.resultText.replace(/```json/g, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(cleaned);
          setResponse(parsed);
        } catch {
          setResponse({ rawText: data.resultText });
        }
      }
    } catch {
      setResponse({ error: 'Failed to connect to AI server.' });
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    'High protein zero bone meal for gym diet',
    'Best fish for quick 10-minute tawa fry',
    'Keto dinner for 4 people with mutton',
    'Fresh organic eggs for morning breakfast'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl max-w-2xl w-full text-white p-6 relative shadow-2xl overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />

        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-white cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
          <Sparkles className="w-5 h-5" />
          <span>Protein Cuts AI Sommelier & Meat Chef</span>
        </div>
        <p className="text-xs text-neutral-300 mb-6">
          Ask our AI chef anything about fresh cuts, protein macros, cooking times, or recipe pairings.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-emerald-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="e.g. 'I want high protein chicken breast for weight loss prep'"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-black border border-emerald-900 focus:border-emerald-500 rounded-2xl pl-11 pr-4 py-3 text-xs text-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-2xl text-xs flex items-center gap-2 transition cursor-pointer"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Ask AI <Sparkles className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Sample Prompts */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          <span className="text-[10px] text-neutral-400 font-bold uppercase py-1">Try asking:</span>
          {samplePrompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setQuery(p);
              }}
              className="text-[11px] bg-black/60 border border-emerald-900 hover:border-emerald-500 px-2.5 py-1 rounded-full text-neutral-300 hover:text-white transition cursor-pointer"
            >
              "{p}"
            </button>
          ))}
        </div>

        {/* AI Output Result Card */}
        {response && (
          <div className="bg-black/60 border border-emerald-900 rounded-2xl p-4 space-y-3 max-h-64 overflow-y-auto custom-scrollbar text-xs">
            {response.recommendations ? (
              response.recommendations.map((rec: any, idx: number) => {
                const matchedProduct = products.find(
                  (p) => p.name.toLowerCase().includes(rec.name?.toLowerCase()) || p.category === rec.category
                ) || products[0];

                return (
                  <div key={idx} className="bg-[#08120B] border border-emerald-900 rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                        <ChefHat className="w-4 h-4 text-emerald-400" /> {rec.name}
                      </h4>
                      <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">
                        {rec.protein}
                      </span>
                    </div>
                    <p className="text-neutral-300 text-xs">{rec.reason}</p>
                    <div className="bg-black/60 p-2 rounded-lg text-neutral-300 text-[11px]">
                      👨‍🍳 <strong>Quick Recipe:</strong> {rec.quickRecipe}
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectProduct(matchedProduct);
                      }}
                      className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold py-1.5 rounded-lg text-xs flex items-center justify-center gap-1 transition cursor-pointer"
                    >
                      View Product & Buy <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            ) : (
              <p className="text-neutral-300 leading-relaxed">{response.rawText || response.error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
