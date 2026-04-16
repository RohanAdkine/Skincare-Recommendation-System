import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Star, Loader2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const BASE_URL = 'http://localhost:5000';

const CATEGORY_ICONS = {
  cleanser: '🧼',
  toner: '💧',
  serum: '🧪',
  moisturizer: '🫙',
  sunscreen: '☀️',
};

const BUDGET_BADGE = {
  low: { label: 'Budget-Friendly', color: 'bg-green-100 text-green-700' },
  medium: { label: 'Mid-Range', color: 'bg-blue-100 text-blue-700' },
  high: { label: 'Premium', color: 'bg-purple-100 text-purple-700' },
};

const Recommendations = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'cleanser', 'toner', 'serum', 'moisturizer', 'sunscreen'];

  useEffect(() => {
    if (!user?.skinType) {
      setLoading(false);
      return;
    }
    const fetchRecommendations = async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}/api/products/recommend`);
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, [user]);

  if (!user?.skinType) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="text-6xl mb-6">🧖‍♀️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Profile needed</h2>
        <p className="text-gray-500 mb-6 max-w-sm">
          We need to know your skin type and budget before we can recommend products.
        </p>
        <Link to="/profile" className="btn-primary px-6 py-3">
          Complete My Profile
        </Link>
      </div>
    );
  }

  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Recommendations</h1>
            <p className="text-gray-500 mt-1">
              Curated for <span className="font-semibold text-brand-600 capitalize">{user.skinType} skin</span>
              {user.budget && <> · <span className="font-semibold text-brand-600 capitalize">{user.budget} budget</span></>}
              {user.concerns?.length > 0 && <> · Targeting: <span className="capitalize">{user.concerns.join(', ')}</span></>}
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex-shrink-0">
            <Star size={12} fill="currentColor" /> Logic Engine Active
          </div>
        </div>

        {/* Info box */}
        <div className="mt-4 flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-700">
          <Info size={14} className="mt-0.5 flex-shrink-0" />
          Products are scored based on how closely they match your skin type, concerns, and budget. Dermatologist-approved items are ranked higher.
        </div>
      </div>

      {/* Category Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`flex-shrink-0 py-1.5 px-4 rounded-full text-sm font-medium border transition-all ${
              filter === cat
                ? 'bg-brand-500 text-white border-brand-500 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
            }`}
          >
            {CATEGORY_ICONS[cat] || ''} {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center p-20 gap-3 text-gray-400">
          <Loader2 className="animate-spin" size={32} />
          <p>Analyzing your profile...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <p className="text-gray-400 text-lg">No products found for this category.</p>
          <button onClick={() => setFilter('all')} className="mt-4 text-brand-600 text-sm font-medium hover:underline">
            View all products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(product => (
            <div key={product._id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
              {/* Product image area */}
              <div className="h-44 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative">
                {product.approved && (
                  <div className="absolute top-3 left-3 bg-white/90 border border-blue-100 text-blue-700 text-xs font-bold px-2 py-1 flex items-center gap-1 rounded-lg shadow-sm">
                    <ShieldCheck size={12} /> Derm Approved
                  </div>
                )}
                <div className="flex flex-col items-center justify-center gap-1">
                  <span className="text-5xl">{CATEGORY_ICONS[product.category] || '🧴'}</span>
                  <span className="text-xs text-gray-400 font-medium uppercase tracking-widest mt-2">{product.brand}</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-gray-100 text-gray-600 font-medium px-2 py-0.5 rounded-full capitalize">
                    {product.category}
                  </span>
                  {product.budgetLevel && (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${BUDGET_BADGE[product.budgetLevel]?.color || 'bg-gray-100 text-gray-600'}`}>
                      {BUDGET_BADGE[product.budgetLevel]?.label}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-gray-900 text-sm leading-snug mb-1 line-clamp-2">{product.name}</h3>
                <p className="text-xs text-gray-500 mb-3">by {product.brand}</p>

                {/* Concern tags */}
                {product.concerns?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.concerns.slice(0, 2).map(c => (
                      <span key={c} className="text-xs bg-brand-50 text-brand-600 px-2 py-0.5 rounded-full capitalize">
                        {c}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-gray-900">${product.price.toFixed(2)}</span>
                  {product.matchScore > 0 && (
                    <span className="text-xs text-gray-400 font-medium">Match score: {product.matchScore}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Recommendations;
