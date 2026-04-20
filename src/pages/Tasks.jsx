import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import AnimatedCard from '../components/UI/AnimatedCard';
import Button from '../components/UI/Button';
import TaskList from '../components/Tasks/TaskList';
import TaskForm from '../components/Tasks/TaskForm';
import TaskFilter from '../components/Tasks/TaskFilter';
import TaskTabs from '../components/Tasks/TaskTabs';
import { useTasks } from '../hooks/useTasks';
import { toast } from 'react-toastify';

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, checkTaskStatus } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  const [currentTab, setCurrentTab] = useState('All Tasks');
  const [filters, setFilters] = useState({ query: '', subjectId: '', priority: '' });

  const handleFormSubmit = (data) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
      toast.success('Task updated successfully.');
    } else {
      addTask(data);
      toast.success('Task created successfully.');
    }
    setShowForm(false);
    setEditingTask(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
      toast.info('Task deleted.');
    }
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // 1. Tab Filter
      const status = checkTaskStatus(task);
      if (currentTab !== 'All Tasks' && status !== currentTab) {
        return false;
      }
      // 2. Sidebar Filters
      if (filters.subjectId && task.subjectId !== filters.subjectId) return false;
      if (filters.priority && task.priority !== filters.priority) return false;
      if (filters.query && !task.title.toLowerCase().includes(filters.query.toLowerCase())) return false;
      
      return true;
    });
  }, [tasks, currentTab, filters, checkTaskStatus]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-950 tracking-tight">Task Management</h2>
          <p className="text-brand-700 mt-1">Organize your study goals efficiently.</p>
        </div>
        {!showForm && (
          <Button onClick={() => { setEditingTask(null); setShowForm(true); }} className="flex items-center gap-2 shadow-sm border border-transparent">
            <Plus className="w-5 h-5" /> Add New Task
          </Button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-6 pt-4">
        {/* Sidebar Filter */}
        <div className="w-full md:w-64 shrink-0">
          <TaskFilter filters={filters} onFilterChange={setFilters} />
        </div>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0">
          {showForm ? (
            <AnimatedCard delay={0} className="p-6 shadow-sm border border-brand-200">
               <div className="flex items-center justify-between mb-6 border-b border-brand-100 pb-4">
                 <h3 className="text-xl font-semibold text-brand-950">
                   {editingTask ? 'Edit Task' : 'Create New Task'}
                 </h3>
               </div>
               <TaskForm 
                 onCancel={() => { setShowForm(false); setEditingTask(null); }} 
                 onSubmit={handleFormSubmit} 
                 defaultValues={editingTask || undefined}
               />
            </AnimatedCard>
          ) : (
            <div className="bg-transparent rounded-xl">
               <TaskTabs currentTab={currentTab} onTabChange={setCurrentTab} />
               <TaskList 
                 tasks={filteredTasks} 
                 onEdit={(task) => { setEditingTask(task); setShowForm(true); }} 
                 onDelete={handleDelete} 
               />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
