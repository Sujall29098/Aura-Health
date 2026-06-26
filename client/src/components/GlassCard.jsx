import React from 'react';

const GlassCard = ({ children, className = '', hoverEffect = false, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`glass rounded-2xl p-6 shadow-glass transition-all duration-300 ${
        hoverEffect ? 'hover:shadow-glass-hover hover:-translate-y-1' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
