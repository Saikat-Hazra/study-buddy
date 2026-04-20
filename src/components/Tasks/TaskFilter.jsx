import React from 'react';
import { useSubjects } from '../../hooks/useSubjects';

const TaskFilter = ({ filters, onFilterChange }) => {
  const { subjects } = useSubjects();

  const handleChange = (e) => {
    onFilterChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-5 border border-slate-200 rounded-xl space-y-5 shadow-sm sticky top-20">
      <h3 className="font-semibold text-slate-900 border-b border-slate-100 pb-2">Filter Tasks</h3>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Search Queries</label>
        <input 
          type="text" 
          name="query" 
          placeholder="Search by title..." 
          value={filters.query || ''} 
          onChange={handleChange} 
          className="w-full rounded-md border-slate-300 p-2 text-sm border focus:ring-indigo-500 focus:border-indigo-500 outline-none" 
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Subject</label>
        <select 
          name="subjectId" 
          value={filters.subjectId || ''} 
          onChange={handleChange} 
          className="w-full rounded-md border-slate-300 p-2 text-sm border focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
        >
          <option value="">All Subjects</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Priority</label>
        <select 
          name="priority" 
          value={filters.priority || ''} 
          onChange={handleChange} 
          className="w-full rounded-md border-slate-300 p-2 text-sm border focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      
      <div className="pt-2">
         <button 
           onClick={() => onFilterChange({ query: '', subjectId: '', priority: '' })}
           className="w-full py-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
         >
           Clear all filters
         </button>
      </div>
    </div>
  );
};

export default TaskFilter;
