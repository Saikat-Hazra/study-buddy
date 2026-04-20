import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../UI/Button';
import { useSubjects } from '../../hooks/useSubjects';
import { useTopics } from '../../hooks/useTopics';
import FileUploadButton from '../UI/FileUploadButton';

const schema = yup.object({
  title: yup.string().required('Task title is required'),
  subjectId: yup.string().required('Please select a subject'),
  topicId: yup.string().required('Please select a topic'),
  deadline: yup.string().required('Deadline date is required'),
  priority: yup.string().required(),
  status: yup.string().required(),
  content: yup.string()
}).required();

const TaskForm = ({ onSubmit, onCancel, defaultValues = { title: '', subjectId: '', topicId: '', deadline: '', priority: 'Medium', status: 'Not Started', content: '' } }) => {
  const { subjects } = useSubjects();
  const { topics } = useTopics();
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues
  });

  const selectedSubject  = watch('subjectId');
  const currentContent   = watch('content') || '';
  const availableTopics  = topics.filter(t => t.subjectId === selectedSubject);

  const handleFileExtracted = (text) => {
    const separator = currentContent.trim() ? '\n\n--- Attached File ---\n\n' : '';
    setValue('content', currentContent + separator + text, { shouldDirty: true });
  };

  const handleFileClear = () => {}; // user keeps or edits textarea manually

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-brand-900">Task Title</label>
        <input 
          {...register("title")} 
          className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none"
          placeholder="e.g., Read Chapter 4 and make notes"
        />
        {errors.title && <p className="mt-1 text-sm text-rose-600">{errors.title.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-brand-900">Subject</label>
          <select 
            {...register("subjectId")} 
            className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none"
          >
            <option value="">Select a subject...</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          {errors.subjectId && <p className="mt-1 text-sm text-rose-600">{errors.subjectId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-brand-900">Topic</label>
          <select 
            {...register("topicId")} 
            disabled={!selectedSubject}
            className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none disabled:bg-brand-100"
          >
            <option value="">{selectedSubject ? 'Select a topic...' : 'Choose subject first'}</option>
            {availableTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
          {errors.topicId && <p className="mt-1 text-sm text-rose-600">{errors.topicId.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-brand-900">Priority</label>
          <select 
            {...register("priority")} 
            className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-900">Deadline</label>
          <input 
            type="date"
            {...register("deadline")} 
            className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none"
          />
          {errors.deadline && <p className="mt-1 text-sm text-rose-600">{errors.deadline.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-900">Initial Status</label>
          <select 
            {...register("status")} 
            className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none"
          >
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Revision">Revision</option>
          </select>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-1">
          <label className="block text-sm font-medium text-brand-900">Study Content</label>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-100 text-indigo-700 border border-indigo-200">
            ✨ Powers AI Flashcards &amp; Summary
          </span>
        </div>
        <textarea
          {...register("content")}
          rows={5}
          className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none resize-y"
          placeholder="Paste your lecture notes, textbook excerpts, or any study material here. The AI will use this to generate accurate flashcards and summaries."
        />
        <FileUploadButton
          onExtracted={handleFileExtracted}
          onClear={handleFileClear}
        />
      </div>

      <div className="pt-2 flex justify-end space-x-3">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        )}
        <Button type="submit" variant="primary">Save Task</Button>
      </div>
    </form>
  );
};

export default TaskForm;
