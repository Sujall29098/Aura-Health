import React from 'react';
import { NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { 
  IoGridOutline, 
  IoPulseOutline, 
  IoMedicalOutline, 
  IoBarChartOutline, 
  IoDocumentTextOutline, 
  IoSettingsOutline, 
  IoShieldCheckmarkOutline,
  IoLogOutOutline
} from 'react-icons/io5';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: IoGridOutline },
    { name: 'Symptom Assistant', path: '/symptom-assistant', icon: IoPulseOutline },
    { name: 'Health Records', path: '/health-records', icon: IoMedicalOutline },
    { name: 'Wellness Tracker', path: '/wellness-tracker', icon: IoBarChartOutline },
    { name: 'AI Summary', path: '/ai-summary', icon: IoDocumentTextOutline },
    { name: 'Settings', path: '/settings', icon: IoSettingsOutline },
  ];

  return (
    <aside className="w-64 fixed inset-y-0 left-0 z-20 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/50 dark:border-slate-800/50">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-200/50 dark:border-slate-800/50">
        <NavLink to="/" className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-primary text-white">
            <IoMedicalOutline className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AuraHealth
          </span>
        </NavLink>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/60'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

        {/* Admin Section (Conditional) */}
        {user && user.role === 'admin' && (
          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
            <span className="px-4 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">
              Administration
            </span>
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-accent text-white shadow-md shadow-accent/20 scale-[1.02]'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/60'
                }`
              }
            >
              <IoShieldCheckmarkOutline className="w-5 h-5" />
              <span>Admin Panel</span>
            </NavLink>
          </div>
        )}
      </nav>

      {/* Logout Footer */}
      <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/50">
        <button
          onClick={logout}
          className="flex w-full items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
        >
          <IoLogOutOutline className="w-5 h-5" />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
