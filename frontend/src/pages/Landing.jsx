import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Sparkles, Activity, ArrowRight, Star, Moon } from 'lucide-react';

const Landing = () => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center overflow-hidden bg-gradient-to-br from-brand-50 via-white to-blue-50 px-4 py-24 sm:py-32">
        {/* Decorative blobs */}
        <div className="absolute top-[-10%] left-[-5%] w-80 h-80 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob pointer-events-none" />
        <div className="absolute top-[-10%] right-[-5%] w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000 pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[30%] w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-brand-200 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-8 shadow-sm">
            <Star size={14} fill="currentColor" /> Dermatologist-Approved Logic Engine
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
            Smarter Skincare,
            <br />
            <span className="text-brand-500">Backed by Science.</span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop guessing. Our AI engine analyzes your skin type, concerns, and budget to craft a personalized routine — no dermatologist appointment needed.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/signup"
              className="btn-primary text-base px-8 py-3.5 shadow-lg shadow-brand-200 hover:shadow-xl hover:shadow-brand-200 hover:-translate-y-0.5 transform transition-all"
            >
              Get your free routine <ArrowRight size={18} className="ml-1" />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-3.5">
              Sign in
            </Link>
          </div>

          <p className="text-sm text-gray-500 mt-6">Free forever — no credit card required</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything your skin needs</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Built using real UX research on what people struggled with: too many choices, budget limits, and inconsistency.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Sparkles className="w-7 h-7 text-brand-500" />,
                bg: 'bg-brand-50',
                title: 'Personalized Routines',
                desc: 'Tell us your skin type and budget. Get an instant morning & night routine curated just for you.'
              },
              {
                icon: <ShieldCheck className="w-7 h-7 text-blue-500" />,
                bg: 'bg-blue-50',
                title: 'Ingredient Safety',
                desc: 'Paste any ingredient list and we\'ll flag harmful chemicals like parabens, sulfates, and hidden fragrances.'
              },
              {
                icon: <Activity className="w-7 h-7 text-pink-500" />,
                bg: 'bg-pink-50',
                title: 'Consistency Tracker',
                desc: 'Check off daily steps, build a streak, and see your skin improve over time with progress records.'
              },
            ].map((f, i) => (
              <div key={i} className="card hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-start">
                <div className={`${f.bg} p-3 rounded-xl mb-4`}>{f.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-16 px-4 bg-brand-500">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to transform your routine?</h2>
          <p className="text-brand-100 mb-8">Join users who finally found a skincare routine that actually works for them.</p>
          <Link to="/signup" className="bg-white text-brand-600 hover:bg-brand-50 font-semibold py-3 px-8 rounded-lg transition-colors inline-flex items-center gap-2 shadow-lg">
            Start for free <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        © {new Date().getFullYear()} DermaAI — Built with care for healthy skin.
      </footer>
    </div>
  );
};

export default Landing;
