import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Upload, Search } from 'lucide-react';
import { PageHeader } from '../../components/shared/PageHeader';
import { DataTable } from '../../components/shared/DataTable';
import { ConfirmDialog } from '../../components/shared/ConfirmDialog';
import { AddMovieDialog, EditMovieDialog } from '../../components/dialogs/MovieDialogs';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { moviesApi } from '../../lib/api';
import ErrorBoundary from '../../components/ErrorBoundary';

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
  originalTitle?: string;
  synopsis?: string;
  durationMins?: number;
  endDate?: string;
  backdropUrl?: string;
  trailerUrl?: string;
}

const AdminMovies: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [addDialog, setAddDialog] = useState({ open: false });
  const [editDialog, setEditDialog] = useState<{
    open: boolean;
    movie: Movie | null;
  }>({ open: false, movie: null });
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    movie: Movie | null;
  }>({ open: false, movie: null });

  // Convert backend movie to frontend format
  const convertBackendMovie = (backendMovie: any): Movie => {
    return {
      id: backendMovie.id.toString(),
      title: backendMovie.title,
      genre: 'Action', // Default since backend might not have genres
      duration: backendMovie.durationMins || 120,
      rating: 'PG-13', // Default
      releaseDate: backendMovie.releaseDate || '',
      status: 'ACTIVE' as const,
      description: backendMovie.synopsis || '',
      posterUrl: backendMovie.posterUrl,
      originalTitle: backendMovie.originalTitle,
      synopsis: backendMovie.synopsis,
      durationMins: backendMovie.durationMins,
      endDate: backendMovie.endDate,
      backdropUrl: backendMovie.backdropUrl,
      trailerUrl: backendMovie.trailerUrl
    };
  };

  // Fetch movies from admin API
  const fetchMovies = async () => {
    setLoading(true);
    try {
      // Try admin endpoint first
      const response = await moviesApi.getAdminMovies({
        page: 0,
        size: 100,
        sortBy: 'id',
        sortDir: 'desc',
        search: searchQuery || undefined
      });
      
      const backendData = response.data?.content || response.data || [];
      const convertedBackendMovies = backendData.map(convertBackendMovie);
      setMovies(convertedBackendMovies);
      
      console.log('Loaded movies from admin API:', convertedBackendMovies.length);
    } catch (error) {
      console.warn('Failed to fetch from admin API, trying public API:', error);
      try {
        // Fallback to public API
        const response = await moviesApi.getAllMovies();
        const backendData = response.data || [];
        const convertedBackendMovies = backendData.map(convertBackendMovie);
        setMovies(convertedBackendMovies);
      } catch (fallbackError) {
        console.error('Failed to fetch movies:', fallbackError);
        setMovies([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [searchQuery]);

  const handleDeleteMovie = async (movie: Movie) => {
    try {
      await moviesApi.deleteMovie(movie.id);
      await fetchMovies();
      console.log(`Movie "${movie.title}" deleted successfully`);
    } catch (error) {
      console.error('Error deleting movie:', error);
    }
  };

  const handleAddMovie = async (newMovie: Movie) => {
    try {
      await moviesApi.createMovie(newMovie);
      await fetchMovies();
      console.log(`Movie "${newMovie.title}" created successfully`);
    } catch (error) {
      console.error('Error creating movie:', error);
    }
  };

  const handleEditMovie = async (updatedMovie: Movie) => {
    try {
      await moviesApi.updateMovie(updatedMovie.id, updatedMovie);
      await fetchMovies();
      console.log(`Movie "${updatedMovie.title}" updated successfully`);
    } catch (error) {
      console.error('Error updating movie:', error);
    }
  };

  // Filter movies based on search query
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      ACTIVE: { variant: 'default' as const, label: 'Active' },
      INACTIVE: { variant: 'secondary' as const, label: 'Inactive' },
      COMING_SOON: { variant: 'outline' as const, label: 'Coming Soon' },
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.ACTIVE;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatDuration = (duration: number) => {
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;
    return `${hours}h ${minutes}m`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const columns = [
    {
      key: 'posterUrl',
      title: 'Poster',
      render: (movie: Movie) => (
        <div className="flex items-center justify-center w-12 h-16 bg-gray-100 rounded-md overflow-hidden">
          {movie.posterUrl ? (
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <Upload className="w-6 h-6 text-gray-400" />
          )}
        </div>
      ),
    },
    {
      key: 'title',
      title: 'Title',
      render: (movie: Movie) => (
        <div>
          <div className="font-semibold text-gray-900">{movie.title}</div>
          {movie.originalTitle && movie.originalTitle !== movie.title && (
            <div className="text-sm text-gray-500">{movie.originalTitle}</div>
          )}
        </div>
      ),
    },
    {
      key: 'genre',
      title: 'Genre',
      render: (movie: Movie) => (
        <span className="text-sm text-gray-600">{movie.genre}</span>
      ),
    },
    {
      key: 'duration',
      title: 'Duration',
      render: (movie: Movie) => (
        <span className="text-sm text-gray-600">
          {formatDuration(movie.duration)}
        </span>
      ),
    },
    {
      key: 'releaseDate',
      title: 'Release Date',
      render: (movie: Movie) => (
        <span className="text-sm text-gray-600">
          {formatDate(movie.releaseDate)}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (movie: Movie) => getStatusBadge(movie.status),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (movie: Movie) => (
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setEditDialog({ open: true, movie })}
            className="h-8 w-8 p-0"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDeleteDialog({ open: true, movie })}
            className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        <PageHeader
          title="Movies Management"
          description="Manage movie listings, showtimes, and details"
        />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Button onClick={() => setAddDialog({ open: true })}>
            <Plus className="mr-2 h-4 w-4" />
            Add Movie
          </Button>
        </div>

        <DataTable
          data={filteredMovies}
          columns={columns}
          loading={loading}
          emptyMessage="No movies found"
        />

        <AddMovieDialog
          open={addDialog.open}
          onOpenChange={(open) => setAddDialog({ open })}
          onSuccess={(movie) => {
            setAddDialog({ open: false });
            fetchMovies();
            console.log('Movie added successfully');
          }}
        />

        <EditMovieDialog
          open={editDialog.open}
          movie={editDialog.movie}
          onOpenChange={(open) => setEditDialog({ open, movie: null })}
          onSuccess={(movie) => {
            setEditDialog({ open: false, movie: null });
            fetchMovies();
          }}
        />

        <ConfirmDialog
          open={deleteDialog.open}
          title="Delete Movie"
          description={`Are you sure you want to delete "${deleteDialog.movie?.title}"? This action cannot be undone.`}
          onOpenChange={(open) => setDeleteDialog({ open, movie: null })}
          onConfirm={() => {
            if (deleteDialog.movie) {
              handleDeleteMovie(deleteDialog.movie);
              setDeleteDialog({ open: false, movie: null });
            }
          }}
        />
      </div>
    </ErrorBoundary>
  );
};

export default AdminMovies;