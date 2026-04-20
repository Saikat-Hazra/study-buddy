import React from 'react';
import AnimatedCard from '../UI/AnimatedCard';

const StatsCard = ({ title, value, icon: Icon, color = 'brand', delay = 0 }) => {
  return (
    <AnimatedCard delay={delay} className="p-6 flex items-center gap-5 border border-brand-200 hover:border-brand-400 transition-colors shadow-sm">
      <div className={`p-3.5 rounded-2xl bg-${color}-100 border border-${color}-200 text-${color}-600 shadow-sm`}>
        <Icon className="w-6 h-6" strokeWidth={2} />
      </div>
      <div>
        <p className="text-sm font-semibold text-brand-700 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-bold text-brand-950 mt-1">{value}</p>
      </div>
    </AnimatedCard>
  );
};

export default StatsCard;
