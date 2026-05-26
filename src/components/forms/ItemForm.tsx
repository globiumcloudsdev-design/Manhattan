'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Item, CreateItemInput } from '@/types/item';
import { Category } from '@/types/category';
import { 
  Package, 
  FolderTree, 
  DollarSign, 
  Boxes, 
  Building2, 
  AlignLeft, 
  CheckCircle,
  Hash,
  Barcode,
  Image,
  Plus,
  X
} from 'lucide-react';

interface ItemFormData {
  productCode: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  packSize: string;
  brand: string;
  isActive: boolean;
}

interface ItemFormProps {
  initialData?: Item;
  onSubmit: (data: globalThis.FormData) => Promise<void>;
  onCancel: () => void;
  categories: Category[];
}

const ItemForm: React.FC<ItemFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  categories
}) => {
  const [loading, setLoading] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<{public_id: string; url: string}[]>([]);
  const [newImagePreviews, setNewImagePreviews] = useState<string[]>([]);

  const form = useForm<ItemFormData>({
    defaultValues: {
      productCode: '',
      name: '',
      category: '',
      price: 0,
      stock: 0,
      description: '',
      packSize: '',
      brand: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        productCode: initialData.productCode,
        name: initialData.name,
        category: typeof initialData.category === 'object' 
          ? initialData.category._id 
          : initialData.category,
        price: initialData.price,
        stock: initialData.stock,
        description: initialData.description || '',
        packSize: initialData.packSize || '',
        brand: initialData.brand || '',
        isActive: initialData.isActive,
      });
      if (initialData.thumbnail) {
        setThumbnailPreview(initialData.thumbnail.url);
      }
      if (initialData.images) {
        const existingUrls = initialData.images.map(img => img.url);
        setImagePreviews(existingUrls);
        setExistingImages(initialData.images.map(img => ({ public_id: img.public_id, url: img.url })));
        setNewImagePreviews([]);
      }
    }
  }, [initialData, form]);

  const handleSubmit = async (values: ItemFormData) => {
    setLoading(true);
    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('productCode', values.productCode);
      formData.append('name', values.name);
      formData.append('category', values.category);
      formData.append('price', values.price.toString());
      formData.append('stock', values.stock.toString());
      formData.append('description', values.description);
      formData.append('packSize', values.packSize);
      formData.append('brand', values.brand);
      formData.append('isActive', values.isActive.toString());
      
      // Append thumbnail file if exists
      if (thumbnailFile) {
        formData.append('thumbnail', thumbnailFile);
      }
      
      // Append image files
      imageFiles.forEach(file => {
        formData.append('images', file);
      });
      
      // Send existing images (for the API to track which ones to keep)
      // Always send, even if empty, so backend knows which images to keep vs delete
      formData.append('existingImages', JSON.stringify(existingImages));
      
      await onSubmit(formData as globalThis.FormData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
      {/* Product Code */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Product Code <span className="text-red-500">*</span>
        </label>
        <div >
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Barcode className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="e.g., PROD-001"
            required
            minLength={1}
            {...form.register('productCode')}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      {/* Product Name */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Product Name <span className="text-red-500">*</span>
        </label>
        <div>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Package className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Enter product name"
            required
            minLength={1}
            {...form.register('name')}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Category <span className="text-red-500">*</span>
        </label>
        <div>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FolderTree className="h-4 w-4 text-slate-400" />
          </div>
          <select
            required
            {...form.register('category')}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm appearance-none"
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price and Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Price
          </label>
          <div>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {/* <DollarSign className="h-4 w-4 text-slate-400" /> */}
            </div>
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              {...form.register('price', { valueAsNumber: true })}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Stock
          </label>
          <div>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Hash className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="number"
              min="0"
              placeholder="0"
              {...form.register('stock', { valueAsNumber: true })}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
        </div>
      </div>

      {/* Brand and Pack Size */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Brand
          </label>
          <div>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Building2 className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Enter brand name"
              {...form.register('brand')}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Pack Size
          </label>
          <div>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Boxes className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="e.g., 500ml, 1kg"
              {...form.register('packSize')}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Description
        </label>
        <div>
          <div className="absolute top-3 left-3 pointer-events-none">
            <AlignLeft className="h-4 w-4 text-slate-400" />
          </div>
          <textarea
            placeholder="Enter product description"
            {...form.register('description')}
            rows={3}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm resize-none"
          />
        </div>
      </div>

      {/* Thumbnail */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Thumbnail Image
        </label>
        <div className="space-y-3">
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setThumbnailFile(file);
                  setThumbnailPreview(URL.createObjectURL(file));
                }
              }}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
            />
          </div>
          {thumbnailPreview && (
            <div className="group">
              <img
                src={thumbnailPreview}
                alt="Thumbnail preview"
                className="w-full h-32 object-cover rounded-lg border border-slate-200"
              />
              <button
                type="button"
                onClick={() => {
                  setThumbnailFile(null);
                  setThumbnailPreview('');
                }}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Additional Images */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Additional Images
        </label>
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="flex-1">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length > 0) {
                    setImageFiles(prev => [...prev, ...files]);
                    const newPreviews = files.map(file => URL.createObjectURL(file));
                    setNewImagePreviews(prev => [...prev, ...newPreviews]);
                    setImagePreviews(prev => [...prev, ...newPreviews]);
                  }
                }}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              />
            </div>
          </div>
          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative group">
                  <img
                    src={preview}
                    alt={`Product image ${index + 1}`}
                    className="w-full h-20 object-cover rounded-lg border border-slate-200"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      // Check if this is an existing image (from DB) or new file
                      // Existing images are at the start of imagePreviews
                      // New images come after existing images
                      const existingCount = existingImages.length;
                      const newImagesCount = newImagePreviews.length;
                      
                      if (index < existingCount) {
                        // It's an existing image - remove from existingImages
                        setExistingImages(prev => prev.filter((_, i) => i !== index));
                      } else if (index >= existingCount && index < existingCount + newImagesCount) {
                        // It's a new file - calculate index in newImagePreviews and imageFiles
                        const newFileIndex = index - existingCount;
                        setImageFiles(prev => prev.filter((_, i) => i !== newFileIndex));
                        setNewImagePreviews(prev => prev.filter((_, i) => i !== newFileIndex));
                      }
                      // Always remove from combined previews
                      setImagePreviews(prev => prev.filter((_, i) => i !== index));
                    }}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status Toggle */}
      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
        <div className="flex items-center gap-2">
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
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-700 transition-all duration-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></div>
              {initialData ? 'Updating...' : 'Creating...'}
            </span>
          ) : (
            initialData ? 'Update Item' : 'Create Item'
          )}
        </button>
      </div>
    </form>
  );
};

export default ItemForm;