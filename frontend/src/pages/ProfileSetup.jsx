import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Save } from 'lucide-react';

const SKIN_TYPES = [
  { value: 'oily', emoji: '💧', desc: 'Shiny, prone to breakouts' },
  { value: 'dry', emoji: '🌵', desc: 'Tight, flaky or rough' },
  { value: 'combination', emoji: '☯️', desc: 'Oily T-zone, dry cheeks' },
  { value: 'sensitive', emoji: '🌸', desc: 'Easily irritated or red' },
  { value: 'normal', emoji: '✨', desc: 'Balanced, few concerns' },
];

const CONCERNS_LIST = [
  { value: 'acne', label: 'Acne & Breakouts', emoji: '😤' },
  { value: 'dark spots', label: 'Dark Spots', emoji: '🟤' },
  { value: 'aging', label: 'Anti-aging', emoji: '⏳' },
  { value: 'dryness', label: 'Dryness', emoji: '💦' },
  { value: 'redness', label: 'Redness', emoji: '🔴' },
  { value: 'oiliness', label: 'Excess Oil', emoji: '🫧' },
];

const BUDGET_LEVELS = [
  { value: 'low', label: 'Budget', price: 'Under $20/product', color: 'green' },
  { value: 'medium', label: 'Mid-range', price: '$20 – $50/product', color: 'blue' },
  { value: 'high', label: 'Premium', price: 'Above $50/product', color: 'purple' },
];

const ProfileSetup = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [skinType, setSkinType] = useState(user?.skinType || '');
  const [budget, setBudget] = useState(user?.budget || '');
  const [concerns, setConcerns] = useState(user?.concerns || []);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const toggleConcern = (c) => {
    setConcerns(prev =>
      prev.includes(c) ? prev.filter(i => i !== c) : [...prev, c]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess('');
    setError('');
    try {
      await updateProfile({ skinType, budget, concerns });
      setSuccess('Profile saved successfully!');
      setTimeout(() => navigate('/recommendations'), 1200);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Could not save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const budgetColors = {
    low: { active: 'border-green-500 bg-green-50 ring-green-200', text: 'text-green-700' },
    medium: { active: 'border-blue-500 bg-blue-50 ring-blue-200', text: 'text-blue-700' },
    high: { active: 'border-purple-500 bg-purple-50 ring-purple-200', text: 'text-purple-700' },
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Your Skin Profile</h1>
        <p className="text-gray-500 mt-1">
          Answer a few questions so we can curate your personalized routine.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Skin type */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-1">What's your skin type?</h2>
          <p className="text-sm text-gray-500 mb-5">Pick the one that best describes your skin.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {SKIN_TYPES.map(type => (
              <button
                type="button"
                key={type.value}
                onClick={() => setSkinType(type.value)}
                className={`relative flex flex-col items-center py-4 px-3 rounded-xl border-2 transition-all duration-200 text-center cursor-pointer ${
                  skinType === type.value
                    ? 'border-brand-500 bg-brand-50 shadow-md shadow-brand-100'
                    : 'border-gray-200 hover:border-brand-300 bg-white hover:shadow-sm'
                }`}
              >
                {skinType === type.value && (
                  <CheckCircle2 className="absolute top-2 right-2 text-brand-500" size={14} />
                )}
                <span className="text-2xl mb-2">{type.emoji}</span>
                <span className={`text-sm font-bold capitalize mb-1 ${skinType === type.value ? 'text-brand-700' : 'text-gray-800'}`}>
                  {type.value}
                </span>
                <span className="text-xs text-gray-500 leading-tight">{type.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Concerns */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-1">What are your skin concerns?</h2>
          <p className="text-sm text-gray-500 mb-5">Select all that apply — we'll prioritize products that target these.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CONCERNS_LIST.map(c => (
              <button
                type="button"
                key={c.value}
                onClick={() => toggleConcern(c.value)}
                className={`flex items-center gap-2 py-3 px-4 rounded-xl border-2 transition-all duration-200 text-left cursor-pointer ${
                  concerns.includes(c.value)
                    ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm'
                    : 'border-gray-200 hover:border-brand-300 text-gray-700 bg-white'
                }`}
              >
                <span className="text-lg">{c.emoji}</span>
                <div>
                  <span className="text-sm font-semibold block">{c.label}</span>
                </div>
                {concerns.includes(c.value) && (
                  <CheckCircle2 size={14} className="ml-auto text-brand-500 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-1">What's your budget?</h2>
          <p className="text-sm text-gray-500 mb-5">We'll recommend products that fit comfortably within your range.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BUDGET_LEVELS.map(b => (
              <button
                type="button"
                key={b.value}
                onClick={() => setBudget(b.value)}
                className={`py-5 px-5 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer ${
                  budget === b.value
                    ? `${budgetColors[b.value].active} ring-2 ring-offset-1`
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className={`text-base font-bold mb-1 ${budget === b.value ? budgetColors[b.value].text : 'text-gray-900'}`}>
                  {b.label}
                </div>
                <div className="text-xs text-gray-500">{b.price}</div>
                {budget === b.value && (
                  <CheckCircle2 size={14} className={`mt-2 ${budgetColors[b.value].text}`} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {success && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl">
            <CheckCircle2 size={18} /> {success}
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
            {error}
          </div>
        )}

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || !skinType || !budget}
            className="btn-primary px-8 py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed gap-2"
          >
            {saving ? (
              'Saving...'
            ) : (
              <><Save size={18} /> Save & Get Recommendations <ArrowRight size={18} /></>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSetup;
