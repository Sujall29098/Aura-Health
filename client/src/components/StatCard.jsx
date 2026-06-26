import React from 'react';
import GlassCard from './GlassCard';

const StatCard = ({ title, value, unit = '', icon: Icon, trend, trendType = 'neutral', color = 'primary' }) => {
  const colorMap = {
    primary: 'text-primary bg-primary/10 dark:bg-primary/20',
    secondary: 'text-secondary bg-secondary/10 dark:bg-secondary/20',
    accent: 'text-accent bg-accent/10 dark:bg-accent/20',
    success: 'text-success bg-success/10 dark:bg-success/20',
    warning: 'text-warning bg-warning/10 dark:bg-warning/20',
    danger: 'text-danger bg-danger/10 dark:bg-danger/20',
  };

  const trendColorMap = {
    up: 'text-success',
    down: 'text-danger',
    neutral: 'text-slate-400 dark:text-slate-500',
  };

  return (
    <GlassCard hoverEffect={true} className="flex items-center justify-between">
      <div className="space-y-2">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400 font-sans uppercase tracking-wider block">
          {title}
        </span>
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-bold font-display tracking-tight">{value}</span>
          {unit && <span className="text-sm text-slate-400 dark:text-slate-500 font-medium">{unit}</span>}
        </div>
        {trend && (
          <p className={`text-xs font-semibold ${trendColorMap[trendType]}`}>
            {trend}
          </p>
        )}
      </div>
      <div className={`p-4 rounded-xl ${colorMap[color] || colorMap.primary}`}>
        {Icon && <Icon className="w-6 h-6" />}
      </div>
    </GlassCard>
  );
};

export default StatCard;
