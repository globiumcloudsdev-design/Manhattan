'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Category, CategoryFormData } from '@/types/category';
import { CheckCircle, FolderTree, Link, FileText } from 'lucide-react';

interface FormData {
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
}

interface CategoryFormProps {
  initialData?: Category;
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onCancel: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [loading, setLoading] = useState(false);
  const [slugPreview, setSlugPreview] = useState('');

  const form = useForm<FormData>({
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      isActive: true,
    },
  });

  const watchName = form.watch('name');
  const watchSlug = form.watch('slug');

  useEffect(() => {
    if (initialData) {
      form.reset({
        name: initialData.name,
        slug: initialData.slug,
        description: initialData.description || '',
        isActive: initialData.isActive,
      });
      setSlugPreview(initialData.slug);
    }
  }, [initialData, form]);

  useEffect(() => {
    if (watchSlug) {
      setSlugPreview(watchSlug);
    }
  }, [watchSlug]);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleSubmit = async (values: FormData) => {
    setLoading(true);
    try {
      await onSubmit(values);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
      {/* Name Field */}
      <div>
        <label className=" text-sm font-medium text-slate-700 mb-1.5">
          Category Name <span className="text-red-500">*</span>
        </label>
        <div className="">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FolderTree className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Enter category name"
            required
            minLength={1}
            {...form.register('name')}
            onChange={(e) => {
              const name = e.target.value;
              form.setValue('name', name);
              form.setValue('slug', generateSlug(name));
            }}
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      {/* Slug Field */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Slug <span className="text-red-500">*</span>
        </label>
        <div className="">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Link className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="category-slug"
            disabled
            {...form.register('slug')}
            className="w-full pl-9 pr-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none text-sm font-mono cursor-not-allowed text-slate-600"
          />
        </div>
        {slugPreview && (
          <p className="mt-1.5 text-xs text-slate-400 flex items-center gap-1">
            <Link className="h-3 w-3" />
            URL: /categories/{slugPreview}
          </p>
        )}
      </div>

      {/* Description Field */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Description
        </label>
        <div className="">
          <div className="absolute top-3 left-3 pointer-events-none">
            <FileText className="h-4 w-4 text-slate-400" />
          </div>
          <textarea
            placeholder="Enter category description (optional)"
            {...form.register('description')}
            rows={3}
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm resize-none"
          />
        </div>
      </div>

      {/* Status Toggle */}
      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2.5">
          <CheckCircle className={`h-4 w-4 ${form.watch('isActive') ? 'text-emerald-500' : 'text-slate-400'}`} />
          <label className="text-sm font-medium text-slate-700 cursor-pointer">
            Active Status
          </label>
        </div>
        <button
          type="button"
          onClick={() => form.setValue('isActive', !form.watch('isActive'))}
          className={`
            relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20
            ${form.watch('isActive') ? 'bg-emerald-500' : 'bg-slate-300'}
          `}
        >
          <span
            className={`
              inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200
              ${form.watch('isActive') ? 'translate-x-6' : 'translate-x-1'}
            `}
          />
        </button>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 mt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-slate-700 transition-all duration-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 text-sm font-medium text-white bg-blue-500 rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></div>
              {initialData ? 'Updating...' : 'Creating...'}
            </span>
          ) : (
            initialData ? 'Update Category' : 'Create Category'
          )}
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;