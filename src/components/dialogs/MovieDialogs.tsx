import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { MovieForm } from '../forms/MovieForm';
import ErrorBoundary from '../ErrorBoundary';

interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: number;
  rating: string;
  releaseDate: string;
  status: 'ACTIVE' | 'INACTIVE' | 'COMING_SOON';
  description?: string;
  director?: string;
  cast?: string;
  language?: string;
  country?: string;
  posterUrl?: string;
}

interface AddMovieDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (movie: Movie) => void;
}

interface EditMovieDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movie: Movie | null;
  onSuccess: (movie: Movie) => void;
}

export const AddMovieDialog: React.FC<AddMovieDialogProps> = ({
  open,
  onOpenChange,
  onSuccess
}) => {
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (formData: any) => {
    setLoading(true);
    try {
      // Simulate API call to create movie
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create unique ID
      const movieId = `movie_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // In real implementation, this would call your movies API
      const newMovie: Movie = {
        id: movieId,
        title: formData.title,
        genre: formData.genre,
        duration: formData.duration,
        rating: formData.rating,
        releaseDate: formData.releaseDate,
        status: formData.status,
        description: formData.description || '',
        director: formData.director || '',
        cast: formData.cast || '',
        language: formData.language || 'Vietnamese',
        country: formData.country || 'Vietnam',
        posterUrl: formData.posterFile ? URL.createObjectURL(formData.posterFile) : undefined
      };
      
      console.log('Creating movie:', newMovie);
      onSuccess(newMovie);
      onOpenChange(false);
    } catch (error) {
      console.error('Error creating movie:', error);
      alert('Failed to create movie. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Add New Movie
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <ErrorBoundary fallback={
            <div className="p-4 text-center text-red-600">
              <p>Error loading form. Please close and try again.</p>
            </div>
          }>
            <MovieForm
              mode="create"
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              loading={loading}
            />
          </ErrorBoundary>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const EditMovieDialog: React.FC<EditMovieDialogProps> = ({
  open,
  onOpenChange,
  movie,
  onSuccess
}) => {
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (formData: any) => {
    if (!movie) return;
    
    setLoading(true);
    try {
      // Simulate API call to update movie
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real implementation, this would call your movies API
      const updatedMovie: Movie = {
        ...movie,
        title: formData.title,
        genre: formData.genre,
        duration: formData.duration,
        rating: formData.rating,
        releaseDate: formData.releaseDate,
        status: formData.status,
        description: formData.description || movie.description || '',
        director: formData.director || movie.director || '',
        cast: formData.cast || movie.cast || '',
        language: formData.language || movie.language || 'Vietnamese',
        country: formData.country || movie.country || 'Vietnam',
        posterUrl: formData.posterFile ? URL.createObjectURL(formData.posterFile) : movie.posterUrl
      };
      
      console.log('Updating movie:', updatedMovie);
      onSuccess(updatedMovie);
      onOpenChange(false);
    } catch (error) {
      console.error('Error updating movie:', error);
      alert('Failed to update movie. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  if (!movie) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Edit Movie: {movie.title}
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <ErrorBoundary fallback={
            <div className="p-4 text-center text-red-600">
              <p>Error loading form. Please close and try again.</p>
            </div>
          }>
            <MovieForm
              mode="edit"
              initialData={{
                title: movie.title,
                genre: movie.genre,
                duration: movie.duration,
                rating: movie.rating,
                releaseDate: movie.releaseDate,
                status: movie.status,
                description: movie.description || '',
                director: movie.director || '',
                cast: movie.cast || '',
                language: movie.language || 'Vietnamese',
                country: movie.country || 'Vietnam',
                posterUrl: movie.posterUrl
              }}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              loading={loading}
            />
          </ErrorBoundary>
        </div>
      </DialogContent>
    </Dialog>
  );
};