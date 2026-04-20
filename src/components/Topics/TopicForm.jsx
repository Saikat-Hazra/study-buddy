import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../UI/Button';
import FileUploadButton from '../UI/FileUploadButton';

const schema = yup.object({
  name: yup.string().required('Topic name is required').min(2),
  difficulty: yup.string().required(),
  status: yup.string().required(),
  notes: yup.string(),
  content: yup.string()
}).required();

const TopicForm = ({ onSubmit, onCancel, defaultValues = { name: '', difficulty: 'Medium', status: 'Not Started', notes: '', content: '' } }) => {
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues
  });

  const currentContent = watch('content') || '';

  const handleFileExtracted = (text) => {
    // Append to existing content (separated by a blank line if content already exists)
    const separator = currentContent.trim() ? '\n\n--- Attached File ---\n\n' : '';
    setValue('content', currentContent + separator + text, { shouldDirty: true });
  };

  const handleFileClear = () => {
    // Nothing to clear from textarea — user may keep or edit manually
  };

  const submitHandler = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Topic Name</label>
        <input 
          {...register("name")} 
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border outline-none"
          placeholder="e.g., Binary Search Trees"
        />
        {errors.name && <p className="mt-1 text-sm text-rose-600">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Difficulty</label>
          <select 
            {...register("difficulty")} 
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border outline-none bg-white"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Status</label>
          <select 
            {...register("status")} 
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border outline-none bg-white"
          >
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Needs Revision">Needs Revision</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Notes (Optional)</label>
        <textarea 
          {...register("notes")} 
          rows={2}
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border outline-none"
          placeholder="Quick notes or links"
        />
      </div>

      <div>
        <div className="flex items-center gap-2 mb-1">
          <label className="block text-sm font-medium text-slate-700">Study Content</label>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-100 text-indigo-700 border border-indigo-200">
            ✨ Powers AI Flashcards &amp; Summary
          </span>
        </div>
        <textarea
          {...register("content")}
          rows={5}
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border outline-none resize-y"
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
        <Button type="submit" variant="primary">Save Topic</Button>
      </div>
    </form>
  );
};

export default TopicForm;
