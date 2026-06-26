import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

const DashboardLayout = () => {
  const location = useLocation();

  // Helper to map route pathnames to friendly topbar titles
  const getPageTitle = (pathname) => {
    if (pathname.includes('/symptom-assistant')) return 'Symptom Assistant';
    if (pathname.includes('/health-records')) return 'Personal Health Records';
    if (pathname.includes('/wellness-tracker')) return 'Wellness Tracker';
    if (pathname.includes('/ai-summary')) return 'AI Health Summary';
    if (pathname.includes('/settings')) return 'Settings';
    if (pathname.includes('/admin/dashboard')) return 'Admin Overview';
    if (pathname.includes('/admin/users')) return 'User Management';
    if (pathname.includes('/admin/analytics')) return 'System Analytics';
    return 'Dashboard';
  };

  const title = getPageTitle(location.pathname);

  return (
    <div className="min-h-screen bg-bgLight dark:bg-bgDark text-slate-800 dark:text-slate-100 flex transition-colors duration-300">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 pl-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <Topbar title={title} />

        {/* Page Content */}
        <main className="flex-grow p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
