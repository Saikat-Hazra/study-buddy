import React from 'react';

const Badge = ({ children, color = 'slate', className = '' }) => {
  const colorStyles = {
    slate:   'bg-brand-100 text-brand-800 border-brand-200',
    indigo:  'bg-brand-100 text-brand-700 border-brand-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    rose:    'bg-rose-50 text-rose-700 border-rose-200',
    amber:   'bg-amber-50 text-amber-700 border-amber-200',
    blue:    'bg-brand-100 text-brand-700 border-brand-200',
  };

  const selectedColor = colorStyles[color] || colorStyles.slate;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${selectedColor} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
