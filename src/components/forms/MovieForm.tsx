import React, { useState, useRef } from 'react';
import { Upload, X, Calendar, Clock, Star, Film } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

interface MovieFormData {
  title: string;
  genre: string;
  duration: number;
  rating: string;
  releaseDate: string;
  description: string;
  director: string;
  cast: string;
  language: string;
  country: string;
  status: 'ACTIVE' | 'INACTIVE' | 'COMING_SOON';
  posterUrl?: string;
}

interface MovieFormProps {
  initialData?: Partial<MovieFormData>;
  onSubmit: (data: MovieFormData & { posterFile?: File }) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
  mode: 'create' | 'edit';
}

const MOVIE_STATUSES = [
  { value: 'ACTIVE', label: 'Active', color: 'bg-green-100 text-green-800' },
  { value: 'INACTIVE', label: 'Inactive', color: 'bg-gray-100 text-gray-800' },
  { value: 'COMING_SOON', label: 'Coming Soon', color: 'bg-blue-100 text-blue-800' }
] as const;

const RATINGS = ['G', 'PG', 'PG-13', 'R', 'NC-17', 'C18'];
const GENRES = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary',
  'Drama', 'Family', 'Fantasy', 'Horror', 'Musical', 'Mystery',
  'Romance', 'Sci-Fi', 'Thriller', 'War', 'Western'
];

export const MovieForm: React.FC<MovieFormProps> = ({
  initialData = {},
  onSubmit,
  onCancel,
  loading = false,
  mode
}) => {
  const [formData, setFormData] = useState<MovieFormData>({
    title: '',
    genre: '',
    duration: 0,
    rating: 'PG-13',
    releaseDate: '',
    description: '',
    director: '',
    cast: '',
    language: 'Vietnamese',
    country: 'Vietnam',
    status: 'ACTIVE',
    ...initialData
  });
  
  const [posterFile, setPosterFile] = useState<File | null>(null);
  const [posterPreview, setPosterPreview] = useState<string>(initialData.posterUrl || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    initialData.genre ? initialData.genre.split(', ') : []
  );
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cleanup effect to prevent memory leaks
  React.useEffect(() => {
    return () => {
      // Clean up any blob URLs when component unmounts
      if (posterPreview && posterPreview.startsWith('blob:')) {
        URL.revokeObjectURL(posterPreview);
      }
    };
  }, [posterPreview]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (selectedGenres.length === 0) newErrors.genre = 'At least one genre is required';
    if (!formData.duration || formData.duration <= 0) newErrors.duration = 'Duration must be greater than 0';
    if (!formData.releaseDate) newErrors.releaseDate = 'Release date is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.director.trim()) newErrors.director = 'Director is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof MovieFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePosterUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setPosterFile(file);
        
        // Clean up previous URL to prevent memory leaks
        if (posterPreview && posterPreview.startsWith('blob:')) {
          URL.revokeObjectURL(posterPreview);
        }
        
        const reader = new FileReader();
        reader.onload = () => {
          setPosterPreview(reader.result as string);
        };
        reader.onerror = () => {
          console.error('Error reading file');
          alert('Error reading file. Please try again.');
        };
        reader.readAsDataURL(file);
      } else {
        alert('Please select an image file');
      }
    }
  };

  const removePoster = () => {
    // Clean up object URL
    if (posterPreview && posterPreview.startsWith('blob:')) {
      URL.revokeObjectURL(posterPreview);
    }
    
    setPosterFile(null);
    setPosterPreview('');
    
    // Safely reset file input
    if (fileInputRef.current) {
      try {
        fileInputRef.current.value = '';
      } catch (error) {
        console.warn('Could not reset file input:', error);
      }
    }
  };

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
    if (errors.genre) {
      setErrors(prev => ({ ...prev, genre: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const submitData = {
      ...formData,
      genre: selectedGenres.join(', ')
    };
    
    try {
      await onSubmit({ ...submitData, posterFile: posterFile || undefined });
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Poster Upload */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label>Movie Poster</Label>
          <div className="relative">
            {posterPreview ? (
              <div className="relative w-full h-64 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden">
                <img 
                  src={posterPreview} 
                  alt="Poster preview" 
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={removePoster}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div 
                className="w-full h-64 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-purple-400 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-12 w-12 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Click to upload poster</span>
                <span className="text-xs text-gray-400">PNG, JPG up to 10MB</span>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePosterUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Basic Information */}
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter movie title"
                className={errors.title ? 'border-red-500' : ''}
              />
              {errors.title && <span className="text-red-500 text-sm">{errors.title}</span>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white text-gray-900"
              >
                {MOVIE_STATUSES.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes) *</Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration || ''}
                onChange={(e) => handleInputChange('duration', parseInt(e.target.value) || 0)}
                placeholder="120"
                min="1"
                className={errors.duration ? 'border-red-500' : ''}
              />
              {errors.duration && <span className="text-red-500 text-sm">{errors.duration}</span>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="rating">Rating</Label>
              <select
                id="rating"
                value={formData.rating}
                onChange={(e) => handleInputChange('rating', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white text-gray-900"
              >
                {RATINGS.map(rating => (
                  <option key={rating} value={rating}>{rating}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="releaseDate">Release Date *</Label>
              <Input
                id="releaseDate"
                type="date"
                value={formData.releaseDate}
                onChange={(e) => handleInputChange('releaseDate', e.target.value)}
                className={errors.releaseDate ? 'border-red-500' : ''}
              />
              {errors.releaseDate && <span className="text-red-500 text-sm">{errors.releaseDate}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Genres */}
      <div className="space-y-2">
        <Label>Genres *</Label>
        <div className="flex flex-wrap gap-2">
          {GENRES.map(genre => (
            <button
              key={genre}
              type="button"
              onClick={() => toggleGenre(genre)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                selectedGenres.includes(genre)
                  ? 'bg-purple-100 text-purple-800 border border-purple-300'
                  : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
        {errors.genre && <span className="text-red-500 text-sm">{errors.genre}</span>}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Enter movie description..."
          rows={4}
          className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none bg-white text-gray-900 placeholder-gray-500 ${
            errors.description ? 'border-red-500' : ''
          }`}
        />
        {errors.description && <span className="text-red-500 text-sm">{errors.description}</span>}
      </div>

      {/* Additional Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="director">Director *</Label>
          <Input
            id="director"
            value={formData.director}
            onChange={(e) => handleInputChange('director', e.target.value)}
            placeholder="Enter director name"
            className={errors.director ? 'border-red-500' : ''}
          />
          {errors.director && <span className="text-red-500 text-sm">{errors.director}</span>}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="cast">Cast</Label>
          <Input
            id="cast"
            value={formData.cast}
            onChange={(e) => handleInputChange('cast', e.target.value)}
            placeholder="Enter main cast (comma separated)"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="language">Language</Label>
          <Input
            id="language"
            value={formData.language}
            onChange={(e) => handleInputChange('language', e.target.value)}
            placeholder="Vietnamese, English, etc."
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Input
            id="country"
            value={formData.country}
            onChange={(e) => handleInputChange('country', e.target.value)}
            placeholder="Vietnam, USA, etc."
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              {mode === 'create' ? 'Creating...' : 'Updating...'}
            </>
          ) : (
            mode === 'create' ? 'Create Movie' : 'Update Movie'
          )}
        </Button>
      </div>
    </form>
  );
};