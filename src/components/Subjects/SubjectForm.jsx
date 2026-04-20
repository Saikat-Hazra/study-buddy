import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../UI/Button';

const schema = yup.object({
  name: yup.string().required('Subject name is required').min(2, 'Must be at least 2 characters'),
  description: yup.string().max(200, 'Description cannot exceed 200 characters'),
  color: yup.string().required('Color label is required')
}).required();

const SubjectForm = ({ onSubmit, defaultValues = { name: '', description: '', color: 'blue' }, onCancel }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues
  });

  const colors = [
    { value: 'slate', label: 'Slate' },
    { value: 'indigo', label: 'Indigo' },
    { value: 'emerald', label: 'Emerald' },
    { value: 'rose', label: 'Rose' },
    { value: 'amber', label: 'Amber' },
    { value: 'blue', label: 'Blue' },
  ];

  const submitHandler = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-brand-900">Subject Name</label>
        <input 
          {...register("name")} 
          className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none transition-colors"
          placeholder="e.g., Data Structures"
        />
        {errors.name && <p className="mt-1 text-sm text-rose-600">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-900">Description</label>
        <textarea 
          {...register("description")} 
          rows={3}
          className="mt-1 block w-full rounded-md border-brand-300 bg-brand-50 shadow-sm focus:border-brand-600 focus:ring-brand-600 sm:text-sm p-2 border outline-none transition-colors"
          placeholder="Brief details about this subject"
        />
        {errors.description && <p className="mt-1 text-sm text-rose-600">{errors.description.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-900 mb-2">Color Label</label>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <label key={c.value} className="flex items-center space-x-2 cursor-pointer bg-brand-50 border border-brand-200 px-3 py-1.5 rounded-lg hover:bg-brand-100 transition-colors">
              <input type="radio" value={c.value} {...register("color")} className="text-brand-600 focus:ring-brand-600 w-4 h-4 cursor-pointer" />
              <span className={`text-sm font-medium text-brand-800`}>{c.label}</span>
            </label>
          ))}
        </div>
        {errors.color && <p className="mt-1 text-sm text-rose-600">{errors.color.message}</p>}
      </div>

      <div className="pt-2 flex justify-end space-x-3">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        )}
        <Button type="submit" variant="primary">Save Subject</Button>
      </div>
    </form>
  );
};

export default SubjectForm;
