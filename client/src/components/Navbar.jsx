import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import { IoSunny, IoMoon, IoMedicalOutline } from 'react-icons/io5';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="p-2 rounded-xl bg-primary text-white group-hover:scale-110 transition-transform">
            <IoMedicalOutline className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AuraHealth
          </span>
        </Link>

        {/* Action Items */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors text-slate-500 dark:text-slate-400"
            aria-label="Toggle Theme"
          >
            {darkMode ? <IoSunny className="w-5 h-5" /> : <IoMoon className="w-5 h-5" />}
          </button>

          {user ? (
            <div className="flex items-center space-x-3">
              <Link
                to="/dashboard"
                className="px-5 py-2 rounded-xl bg-primary text-white hover:bg-primary-light transition-all text-sm font-semibold shadow-md shadow-primary/20"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold hover:text-primary dark:hover:text-primary-light transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 text-sm font-semibold bg-primary text-white rounded-xl hover:bg-primary-light transition-all shadow-md shadow-primary/20"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
