import React, { useState } from 'react';
import axios from 'axios';
import { AlertTriangle, CheckCircle2, Search, Loader2, Info, X } from 'lucide-react';

const BASE_URL = 'http://localhost:5000';

// Expanded list of common harsh ingredients for display
const COMMONLY_FLAGGED = [
  { name: 'Denatured Alcohol / Alcohol Denat.', reason: 'Strips skin\'s natural oils, weakens moisture barrier' },
  { name: 'Parabens (methylparaben, propylparaben)', reason: 'Potential endocrine disruptor, linked to skin irritation' },
  { name: 'SLS / SLES (Sodium Lauryl/Laureth Sulfate)', reason: 'Harsh surfactant, strips natural oils, causes dryness' },
  { name: 'Fragrance / Perfume', reason: 'Common allergen, can trigger reactions in sensitive skin' },
  { name: 'Mineral Oil', reason: 'Can clog pores in high concentrations' },
  { name: 'Oxybenzone', reason: 'Chemical sunscreen agent, potential hormone disruptor' },
];

const IngredientChecker = () => {
  const [ingredients, setIngredients] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!ingredients.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const { data } = await axios.post(`${BASE_URL}/api/ingredient/check`, { ingredients });
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setIngredients('');
    setResult(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="text-5xl mb-4">🔬</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Ingredient Checker</h1>
        <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
          Paste the ingredient list from any product, and we'll instantly flag potentially harmful chemicals you should know about.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Input panel */}
        <div className="lg:col-span-3 space-y-4">
          <form onSubmit={handleCheck} className="card">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-bold text-gray-700">
                Paste Ingredients
              </label>
              {ingredients && (
                <button type="button" onClick={handleClear} className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1">
                  <X size={12} /> Clear
                </button>
              )}
            </div>
            <textarea
              className="input-field min-h-[200px] font-mono text-sm resize-y mb-4 leading-relaxed"
              placeholder="e.g. Water, Glycerin, Niacinamide, Denatured Alcohol, Fragrance, Hyaluronic Acid..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading || !ingredients.trim()}
              className="w-full btn-primary py-3 gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Loader2 size={18} className="animate-spin" /> Analyzing...</>
              ) : (
                <><Search size={18} /> Analyze Ingredients</>
              )}
            </button>
          </form>

          {/* Results */}
          {result && (
            <div className={`card border-2 transition-all ${result.safe ? 'border-green-200 bg-green-50/50' : 'border-red-200 bg-red-50/50'}`}>
              <div className="flex items-start gap-3 mb-4">
                {result.safe ? (
                  <CheckCircle2 className="text-green-500 mt-0.5 flex-shrink-0" size={22} />
                ) : (
                  <AlertTriangle className="text-red-500 mt-0.5 flex-shrink-0" size={22} />
                )}
                <div>
                  <h3 className={`font-bold text-lg ${result.safe ? 'text-green-800' : 'text-red-800'}`}>
                    {result.safe ? 'Looks safe! ✅' : `${result.flaggedIngredients.length} concern(s) found`}
                  </h3>
                  <p className={`text-sm mt-0.5 ${result.safe ? 'text-green-700' : 'text-red-700'}`}>
                    {result.message}
                  </p>
                </div>
              </div>

              {!result.safe && (
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Flagged ingredients:</p>
                  {result.flaggedIngredients.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-white border border-red-100 rounded-lg py-2.5 px-3">
                      <AlertTriangle size={14} className="text-red-400 flex-shrink-0" />
                      <span className="text-sm font-medium text-red-700 capitalize">{item}</span>
                    </div>
                  ))}
                  <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                    ⚠️ These are flagged as commonly harsh or irritating. Individual reactions vary — always patch test new products.
                  </p>
                </div>
              )}

              {result.safe && (
                <p className="text-sm text-green-700 leading-relaxed">
                  We didn't detect any common harsh irritants (denatured alcohol, sulfates, parabens, or synthetic fragrance) in this list. Always patch test!
                </p>
              )}
            </div>
          )}
        </div>

        {/* Info sidebar */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5 bg-amber-50 border-amber-200 border">
            <div className="flex items-center gap-2 mb-3">
              <Info size={16} className="text-amber-600" />
              <h3 className="font-bold text-amber-900 text-sm">How it works</h3>
            </div>
            <ol className="text-xs text-amber-800 space-y-2 leading-relaxed">
              <li>1. Copy the full ingredient list from any product page or label.</li>
              <li>2. Paste it in the text area (comma-separated).</li>
              <li>3. Click Analyze — we'll check against a list of known harsh chemicals.</li>
              <li>4. Review any flagged ingredients before buying.</li>
            </ol>
          </div>

          <div className="card p-5">
            <h3 className="font-bold text-gray-800 mb-3 text-sm flex items-center gap-2">
              <AlertTriangle size={14} className="text-red-500" /> Commonly Flagged
            </h3>
            <div className="space-y-3">
              {COMMONLY_FLAGGED.map((item, i) => (
                <div key={i} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                  <p className="text-xs font-semibold text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientChecker;
