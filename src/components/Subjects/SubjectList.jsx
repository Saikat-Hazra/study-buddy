import React from 'react';
import SubjectCard from './SubjectCard';

const SubjectList = ({ subjects, onEdit, onDelete, onSelect }) => {
  if (!subjects || subjects.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl border-2 border-slate-200 border-dashed">
        <h3 className="mt-2 text-sm font-semibold text-slate-900">No subjects yet</h3>
        <p className="mt-1 text-sm text-slate-500">Get started by adding a new academic subject.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {subjects.map((subject, idx) => (
        <SubjectCard 
          key={subject.id} 
          subject={subject} 
          onEdit={onEdit} 
          onDelete={onDelete} 
          onClick={onSelect}
          delay={Math.min(idx * 50, 500)} // stagger up to max
        />
      ))}
    </div>
  );
};

export default SubjectList;
