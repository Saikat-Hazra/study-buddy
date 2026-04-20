import React from 'react';

const Card = ({ children, className = '', hover = false, onClick, style }) => {
  return (
    <div 
      onClick={onClick}
      style={style}
      className={`bg-brand-50 rounded-xl border border-brand-200 shadow-sm overflow-hidden ${hover ? 'transition-all hover:shadow-md hover:-translate-y-0.5 cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
