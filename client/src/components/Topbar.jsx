import React from 'react';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import { IoSunny, IoMoon, IoPersonCircleOutline } from 'react-icons/io5';

const Topbar = ({ title }) => {
  const { user } = useAuth();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="h-16 sticky top-0 z-10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-8">
      {/* Title */}
      <h1 className="text-xl font-bold font-display tracking-tight text-slate-800 dark:text-white capitalize">
        {title}
      </h1>

      {/* User Actions */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors text-slate-500 dark:text-slate-400"
          aria-label="Toggle Theme"
        >
          {darkMode ? <IoSunny className="w-5.5 h-5.5" /> : <IoMoon className="w-5.5 h-5.5" />}
        </button>

        {/* User Info */}
        <div className="flex items-center space-x-3 border-l border-slate-200 dark:border-slate-800 pl-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {user?.name}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium capitalize">
              {user?.role}
            </p>
          </div>
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt="Avatar"
              className="w-9 h-9 rounded-full object-cover border-2 border-primary/20"
            />
          ) : (
            <IoPersonCircleOutline className="w-9 h-9 text-slate-400 dark:text-slate-500" />
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
