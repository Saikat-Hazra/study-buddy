import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import TopicItem from './TopicItem';
import TopicForm from './TopicForm';
import Button from '../UI/Button';
import { useTopics } from '../../hooks/useTopics';
import { useTasks } from '../../hooks/useTasks';
import { useSubjects } from '../../hooks/useSubjects';
import { toast } from 'react-toastify';

const TopicList = ({ subjectId }) => {
  const { topics, addTopic, updateTopic, deleteTopic } = useTopics();
  const { tasks, updateTask } = useTasks();
  const { subjects } = useSubjects();
  const subject = subjects.find(s => s.id === subjectId);
  const subjectColor = subject?.color || null;
  const [showForm, setShowForm] = useState(false);
  const [editingTopic, setEditingTopic] = useState(null);
  const [filter, setFilter] = useState('All');

  const subjectTopics = topics.filter(t => t.subjectId === subjectId);
  const filteredTopics = filter === 'All' ? subjectTopics : subjectTopics.filter(t => t.status === filter);

  const handleFormSubmit = (data) => {
    if (editingTopic) {
      updateTopic(editingTopic.id, data);
      toast.success('Topic updated.');
    } else {
      addTopic({ ...data, subjectId });
      toast.success('Topic added.');
    }
    setShowForm(false);
    setEditingTopic(null);
  };

  const handleEdit = (topic) => {
    setEditingTopic(topic);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this topic? This removes associated tasks too.')) {
      deleteTopic(id);
      toast.info('Topic deleted.');
    }
  };

  return (
    <div className="mt-6 border-t border-slate-200 pt-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h3 className="text-xl font-bold text-brand-950">Topics</h3>
        {!showForm && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select 
              className="rounded-md border-brand-300 bg-brand-50 py-2 pl-3 pr-10 text-sm focus:border-brand-600 focus:outline-none focus:ring-brand-600"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Needs Revision">Needs Revision</option>
            </select>
            <Button onClick={() => setShowForm(true)} size="sm" className="whitespace-nowrap flex items-center gap-1">
              <Plus className="w-4 h-4" /> Add Topic
            </Button>
          </div>
        )}
      </div>

      {showForm ? (
        <div className="bg-brand-50 p-4 rounded-xl border border-brand-200 mb-6">
          <h4 className="font-medium text-brand-950 mb-4">{editingTopic ? 'Edit Topic' : 'New Topic'}</h4>
          <TopicForm 
            onSubmit={handleFormSubmit}
            onCancel={() => { setShowForm(false); setEditingTopic(null); }}
            defaultValues={editingTopic || undefined}
          />
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTopics.length === 0 ? (
            <p className="text-brand-600 text-sm text-center py-6">No topics found for this subject.</p>
          ) : (
            filteredTopics.map(topic => (
              <TopicItem 
                key={topic.id} 
                topic={topic}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onUpdate={updateTopic}
                onUpdateTask={updateTask}
                tasks={tasks}
                subjectColor={subjectColor}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default TopicList;
