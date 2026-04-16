import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Sun, Moon, CheckCircle2, Circle, Loader2, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const BASE_URL = 'http://localhost:5000';

const RoutineTracker = () => {
  const [routine, setRoutine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchRoutine();
  }, []);

  const fetchRoutine = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${BASE_URL}/api/routine`);
      setRoutine(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleItem = async (timeOfDay, productIndex) => {
    if (saving) return;

    // Optimistic update
    const updated = { ...routine };
    updated[timeOfDay] = updated[timeOfDay].map((item, idx) =>
      idx === productIndex ? { ...item, completed: !item.completed } : item
    );
    setRoutine(updated);

    setSaving(true);
    try {
      await axios.post(`${BASE_URL}/api/routine`, {
        morning: updated.morning,
        night: updated.night
      });
    } catch (err) {
      console.error('Failed to update routine', err);
      // Revert on error
      fetchRoutine();
    } finally {
      setSaving(false);
    }
  };

  const completedCount = (list) => (list || []).filter(i => i.completed).length;
  const totalCount = (list) => (list || []).length;

  const overallProgress = () => {
    if (!routine) return 0;
    const all = [...(routine.morning || []), ...(routine.night || [])];
    if (!all.length) return 0;
    return Math.round((all.filter(i => i.completed).length / all.length) * 100);
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-gray-400 p-20">
        <Loader2 className="animate-spin" size={32} />
        <p>Loading your routine...</p>
      </div>
    );
  }

  const hasItems = (routine?.morning?.length > 0) || (routine?.night?.length > 0);
  const progress = overallProgress();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Daily Routine</h1>
          <p className="text-gray-500 mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchRoutine}
            disabled={loading}
            className="btn-secondary text-sm gap-1.5 py-2"
          >
            <RefreshCw size={14} /> Refresh
          </button>
          <Link to="/recommendations" className="btn-primary text-sm py-2">
            + Add Products
          </Link>
        </div>
      </div>

      {/* Overall progress */}
      {hasItems && (
        <div className="card mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">Today's Progress</span>
            <span className="text-sm font-bold text-brand-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-400 to-brand-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {progress === 100 && (
            <p className="text-sm text-brand-600 font-semibold mt-2 text-center">
              🎉 You completed today's full routine!
            </p>
          )}
        </div>
      )}

      {/* Empty state */}
      {!hasItems && (
        <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-200">
          <div className="text-6xl mb-4">🧴</div>
          <h3 className="font-bold text-xl text-gray-800 mb-2">Your routine is empty</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto text-sm">
            Head over to the Recommendations page to find products and build your routine.
          </p>
          <Link to="/recommendations" className="btn-primary px-6 py-2.5">
            Browse Products
          </Link>
        </div>
      )}

      {/* Routine columns */}
      {hasItems && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Morning */}
          <div className="card border-t-4 border-t-amber-400 p-0 overflow-hidden">
            <div className="bg-amber-50 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-amber-100 p-1.5 rounded-lg">
                  <Sun size={18} className="text-amber-600" />
                </div>
                <div>
                  <h2 className="font-bold text-amber-900">Morning Routine</h2>
                  <p className="text-xs text-amber-700">{completedCount(routine?.morning)} of {totalCount(routine?.morning)} done</p>
                </div>
              </div>
              {/* mini progress ring */}
              <div className="text-sm font-bold text-amber-600 bg-white px-2 py-1 rounded-full border border-amber-200">
                {totalCount(routine?.morning) ? Math.round((completedCount(routine?.morning) / totalCount(routine?.morning)) * 100) : 0}%
              </div>
            </div>

            <div className="divide-y divide-gray-50 px-2 py-2">
              {routine?.morning?.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-6">No morning products added.</p>
              ) : (
                routine.morning.map((item, idx) => (
                  <button
                    key={item._id || idx}
                    onClick={() => toggleItem('morning', idx)}
                    disabled={saving}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                      item.completed
                        ? 'opacity-60'
                        : 'hover:bg-amber-50'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {item.completed
                        ? <CheckCircle2 className="text-brand-500" size={22} />
                        : <Circle size={22} className="text-gray-300" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate ${item.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                        {item.product?.name || 'Product'}
                      </p>
                      <p className="text-xs text-gray-400 capitalize mt-0.5">{item.product?.category} · {item.product?.brand}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Night */}
          <div className="card border-t-4 border-t-indigo-500 p-0 overflow-hidden">
            <div className="bg-indigo-50 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-indigo-100 p-1.5 rounded-lg">
                  <Moon size={18} className="text-indigo-600" />
                </div>
                <div>
                  <h2 className="font-bold text-indigo-900">Night Routine</h2>
                  <p className="text-xs text-indigo-700">{completedCount(routine?.night)} of {totalCount(routine?.night)} done</p>
                </div>
              </div>
              <div className="text-sm font-bold text-indigo-600 bg-white px-2 py-1 rounded-full border border-indigo-200">
                {totalCount(routine?.night) ? Math.round((completedCount(routine?.night) / totalCount(routine?.night)) * 100) : 0}%
              </div>
            </div>

            <div className="divide-y divide-gray-50 px-2 py-2">
              {routine?.night?.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-6">No night products added.</p>
              ) : (
                routine.night.map((item, idx) => (
                  <button
                    key={item._id || idx}
                    onClick={() => toggleItem('night', idx)}
                    disabled={saving}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                      item.completed
                        ? 'opacity-60'
                        : 'hover:bg-indigo-50'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {item.completed
                        ? <CheckCircle2 className="text-brand-500" size={22} />
                        : <Circle size={22} className="text-gray-300" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate ${item.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                        {item.product?.name || 'Product'}
                      </p>
                      <p className="text-xs text-gray-400 capitalize mt-0.5">{item.product?.category} · {item.product?.brand}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {saving && (
        <div className="fixed bottom-4 right-4 bg-gray-800 text-white text-xs px-3 py-2 rounded-lg flex items-center gap-2 shadow-lg">
          <Loader2 size={12} className="animate-spin" />
          Saving...
        </div>
      )}
    </div>
  );
};

export default RoutineTracker;
