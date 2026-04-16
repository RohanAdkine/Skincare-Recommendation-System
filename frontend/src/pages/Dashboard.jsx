import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Activity, Beaker, Sun, Moon, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

const BASE_URL = 'http://localhost:5000';

const Dashboard = () => {
  const { user } = useAuth();
  const [routine, setRoutine] = useState(null);
  const [loadingRoutine, setLoadingRoutine] = useState(true);

  useEffect(() => {
    const fetchRoutine = async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}/api/routine`);
        setRoutine(data);
      } catch (error) {
        console.error('Routine fetch error:', error);
      } finally {
        setLoadingRoutine(false);
      }
    };
    fetchRoutine();
  }, []);

  const calculateProgress = () => {
    if (!routine) return 0;
    const allItems = [...(routine.morning || []), ...(routine.night || [])];
    if (allItems.length === 0) return 0;
    const completed = allItems.filter(item => item.completed).length;
    return Math.round((completed / allItems.length) * 100);
  };

  const progress = calculateProgress();
  const morningDone = routine?.morning?.filter(i => i.completed).length || 0;
  const nightDone = routine?.night?.filter(i => i.completed).length || 0;
  const morningTotal = routine?.morning?.length || 0;
  const nightTotal = routine?.night?.length || 0;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {greeting()}, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-500 mt-1">Here's your skincare overview for today.</p>
      </div>

      {/* Profile incomplete banner */}
      {!user?.skinType && (
        <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-xl p-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-lg shadow-brand-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle size={18} className="text-brand-100" />
              <h3 className="font-bold text-white text-lg">Complete your skin profile</h3>
            </div>
            <p className="text-brand-100 text-sm">Tell us about your skin type and we'll personalize your entire experience.</p>
          </div>
          <Link
            to="/profile"
            className="flex-shrink-0 bg-white text-brand-600 hover:bg-brand-50 font-semibold py-2.5 px-5 rounded-lg transition-colors inline-flex items-center gap-2 text-sm shadow"
          >
            Setup Profile <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* Skin type badge */}
      {user?.skinType && (
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="inline-flex items-center gap-1.5 bg-brand-50 text-brand-700 border border-brand-200 text-sm font-medium px-3 py-1 rounded-full capitalize">
            <CheckCircle2 size={14} /> {user.skinType} skin
          </span>
          {user.budget && (
            <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 text-sm font-medium px-3 py-1 rounded-full capitalize">
              💰 {user.budget} budget
            </span>
          )}
          {user.concerns?.map(c => (
            <span key={c} className="inline-flex items-center gap-1.5 bg-pink-50 text-pink-700 border border-pink-100 text-sm font-medium px-3 py-1 rounded-full capitalize">
              {c}
            </span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Routine progress card */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold flex items-center gap-2 text-gray-800">
              <Activity className="text-brand-500" size={20} /> Today's Progress
            </h2>
            <Link to="/routine" className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View tracker <ArrowRight size={14} />
            </Link>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm font-medium text-gray-600 mb-2">
              <span>Daily routine completion</span>
              <span className="text-brand-600 font-bold">{progress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-brand-400 to-brand-600 h-3 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            {progress === 100 && (
              <p className="text-sm text-brand-600 font-medium mt-2 flex items-center gap-1">
                <CheckCircle2 size={14} /> Amazing! Today's routine complete 🎉
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="bg-amber-100 p-1.5 rounded-lg"><Sun size={16} className="text-amber-600" /></div>
                  <h3 className="font-bold text-amber-900 text-sm">Morning</h3>
                </div>
                <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">{morningDone}/{morningTotal}</span>
              </div>
              <div className="w-full bg-amber-100 rounded-full h-1.5">
                <div className="bg-amber-400 h-1.5 rounded-full transition-all" style={{ width: morningTotal ? `${(morningDone / morningTotal) * 100}%` : '0%' }} />
              </div>
            </div>

            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="bg-indigo-100 p-1.5 rounded-lg"><Moon size={16} className="text-indigo-600" /></div>
                  <h3 className="font-bold text-indigo-900 text-sm">Night</h3>
                </div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">{nightDone}/{nightTotal}</span>
              </div>
              <div className="w-full bg-indigo-100 rounded-full h-1.5">
                <div className="bg-indigo-400 h-1.5 rounded-full transition-all" style={{ width: nightTotal ? `${(nightDone / nightTotal) * 100}%` : '0%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-gray-800">Quick Actions</h2>

          <Link to="/recommendations" className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 border-l-4 border-l-brand-500 flex items-start gap-3 group">
            <div className="bg-brand-50 p-2 rounded-lg group-hover:bg-brand-100 transition-colors">
              <Beaker className="text-brand-600" size={18} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm mb-0.5">Product Recommendations</h3>
              <p className="text-xs text-gray-500">See AI-curated products for your {user?.skinType || 'skin'} type.</p>
            </div>
          </Link>

          <Link to="/ingredients" className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 border-l-4 border-l-blue-500 flex items-start gap-3 group">
            <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
              <ShieldCheck className="text-blue-600" size={18} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm mb-0.5">Ingredient Checker</h3>
              <p className="text-xs text-gray-500">Scan products for harmful hidden ingredients.</p>
            </div>
          </Link>

          <Link to="/profile" className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 border-l-4 border-l-gray-300 flex items-start gap-3 group">
            <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-gray-200 transition-colors">
              <Activity className="text-gray-500" size={18} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm mb-0.5">Update Skin Profile</h3>
              <p className="text-xs text-gray-500">Change your skin concerns or budget preferences.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
