import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-center py-16 bg-brand-50 rounded-xl border-2 border-brand-200 border-dashed">
        <h3 className="mt-2 text-sm font-semibold text-brand-950">No tasks found</h3>
        <p className="mt-1 text-sm text-brand-700">You don't have any tasks matching this criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-6">
      {tasks.map((task) => (
        <TaskCard 
          key={task.id} 
          task={task} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default TaskList;
