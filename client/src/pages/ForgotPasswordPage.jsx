import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setToast({ type: 'error', message: 'Email is required.' });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/auth/forgot-password`, { email });
      if (res.data.success) {
        setSuccessMsg(res.data.message);
        setToast({ type: 'success', message: 'Reset instruction sent!' });
      }
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'Error occurred. Please verify your email.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 relative py-12">
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl -translate-y-1/2"></div>

      <GlassCard className="w-full max-w-md space-y-8 relative z-10 p-8 sm:p-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold font-display tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Forgot Password
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Enter your email to receive recovery instructions
          </p>
        </div>

        {successMsg ? (
          <div className="space-y-6 text-center">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-sm leading-relaxed">
              {successMsg}
            </div>
            <Link
              to="/login"
              className="inline-block px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-light transition-all shadow-md shadow-primary/20 text-sm"
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                placeholder="e.g. name@example.com"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-light hover:scale-[1.02] active:scale-95 transition-all shadow-md shadow-primary/20 flex items-center justify-center"
            >
              {loading ? <LoadingSpinner size="sm" /> : 'Send Recovery Link'}
            </button>

            <div className="text-center pt-2">
              <Link
                to="/login"
                className="text-sm font-semibold text-primary hover:text-primary-light transition-colors"
              >
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </GlassCard>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default ForgotPasswordPage;
