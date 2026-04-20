import React from 'react';
import AnimatedCard from '../components/UI/AnimatedCard';

export default function NotFound() {
  return (
    <AnimatedCard className="p-6 text-center py-20">
      <h2 className="text-2xl font-bold text-slate-900">404 - Not Found</h2>
      <p className="text-slate-500 mt-2">The page you are looking for does not exist.</p>
    </AnimatedCard>
  );
}
