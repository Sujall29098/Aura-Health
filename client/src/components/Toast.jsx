import React, { useEffect } from 'react';
import { IoCheckmarkCircle, IoAlertCircle, IoInformationCircle, IoClose } from 'react-icons/io5';

const Toast = ({ message, type = 'success', onClose, duration = 4000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeConfig = {
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900',
      text: 'text-emerald-800 dark:text-emerald-200',
      icon: IoCheckmarkCircle,
    },
    error: {
      bg: 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900',
      text: 'text-rose-800 dark:text-rose-200',
      icon: IoAlertCircle,
    },
    info: {
      bg: 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-900',
      text: 'text-sky-800 dark:text-sky-200',
      icon: IoInformationCircle,
    },
  };

  const currentType = typeConfig[type] || typeConfig.success;
  const Icon = currentType.icon;

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-slide-up">
      <div className={`flex items-center space-x-3 p-4 rounded-xl border shadow-lg ${currentType.bg} ${currentType.text} backdrop-blur-md`}>
        <Icon className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-medium pr-4">{message}</p>
        <button
          onClick={onClose}
          className="p-1 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded-full transition-colors"
        >
          <IoClose className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
