import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, User, LogOut, Menu, X, Sun, Beaker, Activity, LayoutDashboard, ShieldCheck, PackageOpen } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { to: '/routine', label: 'My Routine', icon: <Sun size={16} /> },
    { to: '/recommendations', label: 'Products', icon: <Beaker size={16} /> },
    { to: '/ingredients', label: 'Ingredient Checker', icon: <ShieldCheck size={16} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to={user ? '/dashboard' : '/'} className="flex-shrink-0 flex items-center gap-2" onClick={() => setMobileOpen(false)}>
              <div className="bg-brand-500 p-1.5 rounded-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">DermaAI</span>
            </Link>

            {/* Desktop nav links */}
            {user && (
              <div className="hidden md:ml-8 md:flex md:items-center md:space-x-1">
                {navLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(link.to)
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
                {user.role === 'Admin' && (
                  <Link
                    to="/admin/products"
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/admin/products')
                        ? 'bg-purple-50 text-purple-700'
                        : 'text-purple-600 hover:text-purple-800 hover:bg-purple-50'
                    }`}
                  >
                    <PackageOpen size={16} /> Admin
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Desktop right side */}
          <div className="hidden md:flex md:items-center md:gap-3">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/profile') ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 text-xs font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span>{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg text-sm font-medium">
                  Log in
                </Link>
                <Link to="/signup" className="btn-primary text-sm px-4">
                  Sign up free
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white pb-4">
          <div className="px-4 pt-3 space-y-1">
            {user && navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.to) ? 'bg-brand-50 text-brand-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.icon} {link.label}
              </Link>
            ))}
            {user?.role === 'Admin' && (
              <Link
                to="/admin/products"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/admin/products') ? 'bg-purple-50 text-purple-700' : 'text-purple-600 hover:bg-purple-50'
                }`}
              >
                <PackageOpen size={16} /> Admin — Products
              </Link>
            )}
            <div className="pt-2 border-t border-gray-100 mt-2">
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                    <User size={16} /> My Profile
                  </Link>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50">
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Log in</Link>
                  <Link to="/signup" onClick={() => setMobileOpen(false)} className="block mt-1 px-3 py-3 text-sm font-medium text-brand-600 bg-brand-50 rounded-lg">Sign up free</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
