import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-bgLight dark:bg-bgDark text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="py-8 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm text-slate-400 dark:text-slate-500 font-sans">
            &copy; {new Date().getFullYear()} AuraHealth — Smart Wellness. Guided by AI.
          </p>
          <p className="text-xs text-slate-400/80 dark:text-slate-500/80 mt-2 max-w-2xl mx-auto italic">
            Disclaimer: AuraHealth is for educational and assistance purposes only. It does NOT provide medical diagnosis, treatment, or advice. Always consult a healthcare professional.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
