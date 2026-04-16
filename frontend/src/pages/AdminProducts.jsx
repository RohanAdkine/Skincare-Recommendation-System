import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Plus, Trash2, ShieldCheck, PackageOpen, Loader2, X, CheckCircle2 } from 'lucide-react';

const BASE_URL = 'http://localhost:5000';

const EMPTY_FORM = {
  name: '',
  brand: '',
  category: 'cleanser',
  price: '',
  budgetLevel: 'low',
  skinTypes: [],
  concerns: [],
  ingredients: '',
  approved: false,
};

const SKIN_TYPE_OPTIONS = ['oily', 'dry', 'combination', 'sensitive', 'normal', 'all'];
const CONCERN_OPTIONS = ['acne', 'dark spots', 'aging', 'dryness', 'redness', 'oiliness', 'sun damage'];
const CATEGORY_OPTIONS = ['cleanser', 'toner', 'serum', 'moisturizer', 'sunscreen'];
const BUDGET_OPTIONS = ['low', 'medium', 'high'];

const CATEGORY_ICONS = {
  cleanser: '🧼', toner: '💧', serum: '🧪', moisturizer: '🫙', sunscreen: '☀️',
};

const AdminProducts = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Guard: only Admin
  if (!user || user.role !== 'Admin') {
    return <Navigate to="/dashboard" />;
  }

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/products`);
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const toggleArray = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(v => v !== value)
        : [...prev[field], value],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.brand || !form.price) {
      showToast('Name, brand and price are required.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        ingredients: form.ingredients.split(',').map(s => s.trim()).filter(Boolean),
      };
      await axios.post(`${BASE_URL}/api/products`, payload);
      showToast('Product added successfully! 🎉');
      setForm(EMPTY_FORM);
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add product.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    setDeletingId(id);
    try {
      await axios.delete(`${BASE_URL}/api/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
      showToast('Product deleted.');
    } catch (err) {
      showToast('Failed to delete product.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-fade-in ${
          toast.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
        }`}>
          <CheckCircle2 size={16} />
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin — Products</h1>
          <p className="text-gray-500 mt-1">Manage the product catalog used for recommendations.</p>
        </div>
        <button
          onClick={() => setShowForm(v => !v)}
          className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm flex-shrink-0"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {/* Add Product Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
            <PackageOpen size={20} className="text-brand-500" /> New Product
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Name */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Product Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Gentle Foaming Cleanser"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition"
              />
            </div>

            {/* Brand */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Brand *</label>
              <input
                type="text"
                value={form.brand}
                onChange={e => setForm(p => ({ ...p, brand: e.target.value }))}
                placeholder="e.g. CeraVe"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
              <select
                value={form.category}
                onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition bg-white"
              >
                {CATEGORY_OPTIONS.map(c => (
                  <option key={c} value={c}>{CATEGORY_ICONS[c]} {c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Price ($) *</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={e => setForm(p => ({ ...p, price: e.target.value }))}
                placeholder="e.g. 15.99"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition"
              />
            </div>

            {/* Budget Level */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Budget Level</label>
              <div className="flex gap-2">
                {BUDGET_OPTIONS.map(b => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setForm(p => ({ ...p, budgetLevel: b }))}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-all capitalize ${
                      form.budgetLevel === b
                        ? 'bg-brand-500 text-white border-brand-500'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Ingredients <span className="font-normal text-gray-400">(comma-separated)</span></label>
              <input
                type="text"
                value={form.ingredients}
                onChange={e => setForm(p => ({ ...p, ingredients: e.target.value }))}
                placeholder="e.g. Ceramides, Niacinamide, Hyaluronic Acid"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition"
              />
            </div>

            {/* Skin Types */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-2">Skin Types</label>
              <div className="flex flex-wrap gap-2">
                {SKIN_TYPE_OPTIONS.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleArray('skinTypes', s)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all capitalize ${
                      form.skinTypes.includes(s)
                        ? 'bg-brand-500 text-white border-brand-500'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Concerns */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-semibold text-gray-600 mb-2">Targets (Skin Concerns)</label>
              <div className="flex flex-wrap gap-2">
                {CONCERN_OPTIONS.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleArray('concerns', c)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all capitalize ${
                      form.concerns.includes(c)
                        ? 'bg-pink-500 text-white border-pink-500'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Derm Approved toggle */}
            <div className="lg:col-span-3">
              <label className="flex items-center gap-3 cursor-pointer w-fit">
                <div
                  onClick={() => setForm(p => ({ ...p, approved: !p.approved }))}
                  className={`w-11 h-6 rounded-full relative transition-colors ${form.approved ? 'bg-brand-500' : 'bg-gray-200'}`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.approved ? 'translate-x-5' : ''}`} />
                </div>
                <span className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-blue-500" /> Dermatologist Approved
                </span>
              </label>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
              {submitting ? 'Adding...' : 'Add Product'}
            </button>
          </div>
        </form>
      )}

      {/* Product List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-gray-400">
          <Loader2 className="animate-spin" size={32} />
          <p>Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-4">📦</p>
          <p className="text-gray-500 font-medium">No products yet. Add your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map(product => (
            <div key={product._id} className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col overflow-hidden group hover:shadow-md transition-all">
              {/* Image area */}
              <div className="h-36 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative">
                {product.approved && (
                  <div className="absolute top-2 left-2 bg-white/90 border border-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 flex items-center gap-1 rounded-lg shadow-sm">
                    <ShieldCheck size={11} /> Derm
                  </div>
                )}
                <div className="flex flex-col items-center gap-1">
                  <span className="text-4xl">{CATEGORY_ICONS[product.category] || '🧴'}</span>
                  <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">{product.brand}</span>
                </div>
                {/* Delete button */}
                <button
                  onClick={() => handleDelete(product._id)}
                  disabled={deletingId === product._id}
                  className="absolute top-2 right-2 bg-white text-red-500 border border-red-100 hover:bg-red-50 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-sm"
                  title="Delete product"
                >
                  {deletingId === product._id
                    ? <Loader2 size={13} className="animate-spin" />
                    : <Trash2 size={13} />}
                </button>
              </div>

              {/* Info */}
              <div className="p-3 flex-1 flex flex-col">
                <span className="text-xs text-gray-400 uppercase tracking-wider font-medium capitalize">{product.category}</span>
                <h3 className="font-bold text-gray-900 text-sm leading-snug mt-0.5 line-clamp-2">{product.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5 mb-2">by {product.brand}</p>
                {product.concerns?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {product.concerns.slice(0, 2).map(c => (
                      <span key={c} className="text-xs bg-pink-50 text-pink-600 px-2 py-0.5 rounded-full capitalize">{c}</span>
                    ))}
                  </div>
                )}
                <div className="mt-auto pt-2 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-gray-900">${product.price?.toFixed(2)}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${
                    product.budgetLevel === 'low' ? 'bg-green-100 text-green-700' :
                    product.budgetLevel === 'medium' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>{product.budgetLevel}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
