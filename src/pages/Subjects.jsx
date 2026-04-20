import React, { useState } from 'react';
import { Plus, ArrowLeft } from 'lucide-react';
import { useSubjects } from '../hooks/useSubjects';
import SubjectList from '../components/Subjects/SubjectList';
import SubjectForm from '../components/Subjects/SubjectForm';
import TopicList from '../components/Topics/TopicList';
import Button from '../components/UI/Button';
import AnimatedCard from '../components/UI/AnimatedCard';
import Badge from '../components/UI/Badge';
import { toast } from 'react-toastify';

export default function Subjects() {
  const { subjects, addSubject, updateSubject, deleteSubject } = useSubjects();
  const [showForm, setShowForm] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const handleAddClick = () => {
    setEditingSubject(null);
    setShowForm(true);
  };

  const handleFormSubmit = (data) => {
    if (editingSubject) {
      updateSubject(editingSubject.id, data);
      toast.success('Subject updated smoothly!');
      if (selectedSubject && selectedSubject.id === editingSubject.id) {
        setSelectedSubject({ ...selectedSubject, ...data });
      }
    } else {
      addSubject(data);
      toast.success('New subject added to your roster!');
    }
    setShowForm(false);
    setEditingSubject(null);
  };

  const handleEdit = (subject) => {
    setEditingSubject(subject);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you certain? Deleting a subject will remove all its topics and tasks.')) {
      deleteSubject(id);
      if (selectedSubject && selectedSubject.id === id) setSelectedSubject(null);
      toast.info('Subject deleted.');
    }
  };

  if (selectedSubject && !showForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 border-b border-brand-300 pb-4">
          <Button variant="ghost" onClick={() => setSelectedSubject(null)} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Subjects
          </Button>
        </div>
        <AnimatedCard delay={0} className="p-6">
           <div className="flex justify-between items-start">
             <div>
               <h2 className="text-2xl font-bold text-brand-950 tracking-tight">{selectedSubject.name}</h2>
               <p className="text-brand-700 mt-2 max-w-3xl">{selectedSubject.description}</p>
             </div>
             <Badge color={selectedSubject.color} className="capitalize px-3 py-1 text-sm">{selectedSubject.color}</Badge>
           </div>
           
           <TopicList subjectId={selectedSubject.id} />
        </AnimatedCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-950 tracking-tight">Your Subjects</h2>
          <p className="text-brand-700 mt-1">Manage everything you are learning in one place.</p>
        </div>
        {!showForm && (
          <Button onClick={handleAddClick} className="flex items-center gap-2 shadow-sm">
            <Plus className="w-4 h-4" /> Add Subject
          </Button>
        )}
      </div>

      {showForm ? (
        <AnimatedCard delay={0} className="p-6 max-w-2xl shadow-sm border border-brand-200">
          <div className="flex items-center justify-between mb-6 border-b border-brand-100 pb-4">
            <h3 className="text-xl font-semibold text-brand-950">
              {editingSubject ? 'Edit Subject' : 'Create New Subject'}
            </h3>
          </div>
          <SubjectForm 
            onSubmit={handleFormSubmit}
            onCancel={() => { setShowForm(false); setEditingSubject(null); }}
            defaultValues={editingSubject || { name: '', description: '', color: 'blue' }}
          />
        </AnimatedCard>
      ) : (
        <SubjectList subjects={subjects} onEdit={handleEdit} onDelete={handleDelete} onSelect={setSelectedSubject} />
      )}
    </div>
  );
}
