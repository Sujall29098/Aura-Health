import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { 
  IoSettingsOutline, 
  IoPersonOutline, 
  IoLockClosedOutline, 
  IoSunnyOutline, 
  IoMoonOutline, 
  IoTrashOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';

const SettingsPage = () => {
  const { user, updateProfile, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();

  const [name, setName] = useState(user?.name || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submittingProfile, setSubmittingProfile] = useState(false);
  const [toast, setToast] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!name) {
      setToast({ type: 'error', message: 'Name cannot be empty.' });
      return;
    }

    if (password && password !== confirmPassword) {
      setToast({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    try {
      setSubmittingProfile(true);
      const res = await updateProfile(name, password || null);
      if (res.success) {
        setToast({ type: 'success', message: 'Profile updated successfully!' });
        setPassword('');
        setConfirmPassword('');
      } else {
        setToast({ type: 'error', message: res.message });
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to update profile.' });
    } finally {
      setSubmittingProfile(false);
    }
  };

  const handleClearHealthRecords = async () => {
    if (!window.confirm('Are you sure you want to clear your height, weight, and blood group health profile?')) return;

    try {
      const res = await axios.delete(`${API_URL}/health`);
      if (res.data.success) {
        setToast({ type: 'success', message: 'Health records cleared.' });
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Could not clear health record.' });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Account Settings Form Column */}
      <div className="lg:col-span-2 space-y-6">
        <GlassCard className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <IoPersonOutline className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display">Account Profile</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">Update account credentials and username</p>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                User Email (cannot change)
              </label>
              <input
                type="email"
                value={user?.email || ''}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed outline-none text-sm"
                disabled
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  New Password (optional)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <IoLockClosedOutline className="w-5 h-5" />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Confirm Password
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <IoLockClosedOutline className="w-5 h-5" />
                  </span>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submittingProfile}
              className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-light hover:scale-[1.01] active:scale-95 transition-all shadow-md shadow-primary/20 flex items-center justify-center"
            >
              {submittingProfile ? <LoadingSpinner size="sm" /> : 'Update Profile'}
            </button>
          </form>
        </GlassCard>
      </div>

      {/* Quick Settings Action Side Panel */}
      <div className="space-y-6">
        {/* Preference Settings */}
        <GlassCard className="space-y-6">
          <h3 className="text-base font-bold font-display border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            Preferences
          </h3>

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
              Dark Mode Theme
            </span>
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300"
            >
              {darkMode ? (
                <div className="flex items-center space-x-1">
                  <IoSunnyOutline className="w-4 h-4" />
                  <span className="text-xs font-semibold">Light</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1">
                  <IoMoonOutline className="w-4 h-4" />
                  <span className="text-xs font-semibold">Dark</span>
                </div>
              )}
            </button>
          </div>
        </GlassCard>

        {/* Danger Zone */}
        <GlassCard className="space-y-5 border border-rose-500/20 dark:border-rose-500/10 bg-rose-500/2">
          <h3 className="text-base font-bold font-display border-b border-rose-200/20 dark:border-rose-900/20 pb-4 text-rose-500 flex items-center space-x-2">
            <IoAlertCircleOutline className="w-5 h-5" />
            <span>Danger Zone</span>
          </h3>

          <button
            onClick={handleClearHealthRecords}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-rose-200/35 hover:bg-rose-500 hover:text-white transition-colors text-xs font-semibold text-rose-500"
          >
            <span>Clear Health Records</span>
            <IoTrashOutline className="w-4 h-4" />
          </button>
        </GlassCard>
      </div>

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

export default SettingsPage;
