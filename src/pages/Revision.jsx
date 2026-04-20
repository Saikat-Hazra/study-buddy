import React, { useState } from 'react';
import AnimatedCard from '../components/UI/AnimatedCard';
import { useTopics } from '../hooks/useTopics';
import { useTasks } from '../hooks/useTasks';
import TopicItem from '../components/Topics/TopicItem';
import TaskCard from '../components/Tasks/TaskCard';
import TaskForm from '../components/Tasks/TaskForm';
import { toast } from 'react-toastify';

export default function Revision() {
  const { topics, deleteTopic } = useTopics();
  const { tasks, checkTaskStatus, updateTask, deleteTask } = useTasks();

  const [editingTask, setEditingTask] = useState(null);

  const revisionTopics = topics.filter(t => t.status === 'Needs Revision');
  const revisionTasks = tasks.filter(t => checkTaskStatus(t) === 'Revision');

  const handleTaskSubmit = (data) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
      setEditingTask(null);
      toast.success('Task updated');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-950 tracking-tight">Revision Planner</h2>
          <p className="text-brand-700 mt-1 max-w-2xl">Topics and tasks marked for revision. Focus here to cement your learning.</p>
        </div>
      </div>

      {editingTask && (
        <AnimatedCard className="p-6 mb-6 border border-brand-200">
          <h3 className="font-semibold text-lg mb-4">Edit Revision Task</h3>
          <TaskForm 
            defaultValues={editingTask} 
            onSubmit={handleTaskSubmit} 
            onCancel={() => setEditingTask(null)}
          />
        </AnimatedCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-brand-300">
        {/* Revision Topics */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-brand-950 flex items-center gap-2">
            <span className="p-1.5 bg-amber-100 text-amber-600 rounded-lg">📚</span>
            Topics to Revise
          </h3>
          {revisionTopics.length === 0 ? (
            <AnimatedCard delay={0} className="p-8 text-center bg-brand-100 border border-brand-200 border-dashed shadow-none">
              <p className="text-sm font-medium text-brand-800">You're caught up!</p>
              <p className="text-xs text-brand-700 mt-1">No topics currently need revision.</p>
            </AnimatedCard>
          ) : (
             <div className="space-y-3">
               {revisionTopics.map(topic => (
                 <TopicItem key={topic.id} topic={topic} onEdit={() => toast.info('Edit topics from the Subjects page')} onDelete={deleteTopic} />
               ))}
             </div>
          )}
        </div>

        {/* Revision Tasks */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-brand-950 flex items-center gap-2">
            <span className="p-1.5 bg-brand-100 text-brand-600 rounded-lg">✅</span>
            Revision Tasks
          </h3>
          {revisionTasks.length === 0 ? (
            <AnimatedCard delay={100} className="p-8 text-center bg-brand-100 border border-brand-200 border-dashed shadow-none">
              <p className="text-sm font-medium text-brand-800">All clear!</p>
              <p className="text-xs text-brand-700 mt-1">No tasks are marked for revision.</p>
            </AnimatedCard>
          ) : (
            <div className="space-y-3">
              {revisionTasks.map(task => (
                <TaskCard key={task.id} task={task} onEdit={setEditingTask} onDelete={deleteTask} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
