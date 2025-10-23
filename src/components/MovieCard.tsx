import React from 'react';
import { Link } from 'react-router-dom';

interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate: string;
  genres?: string[];
  averageRating?: number;
}

interface MovieCardProps {
  movie: Movie;
  className?: string;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, className = '' }) => {
  // Format release date
  const formatReleaseDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Handle missing poster image
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/images/movie-placeholder.jpg';
  };

  // Display stars based on rating
  const renderStars = (rating?: number) => {
    if (!rating) return null;
    
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 > 0.2 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    const stars = [];
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={`full-${movie.id}-${i}`} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }
    
    // Add half star
    if (halfStar === 1) {
      stars.push(
        <svg key={`half-${movie.id}`} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }
    
    // Add empty stars
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${movie.id}-${i}`} className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }
    
    return (
      <div className="flex items-center">
        {stars}
        <span className="text-xs ml-1 text-gray-400">({rating.toFixed(1)})</span>
      </div>
    );
  };

  return (
    <div className={`movie-card overflow-hidden rounded-lg shadow-lg bg-gray-900 transition-transform hover:scale-105 ${className}`}>
      <Link to={`/movies/${movie.id}`} className="block relative">
        <div className="aspect-[2/3] overflow-hidden bg-gray-800 relative">
          <img 
            src={movie.posterUrl || '/images/movie-placeholder.jpg'} 
            alt={`${movie.title} poster`} 
            className="w-full h-full object-cover transition-opacity hover:opacity-75"
            onError={handleImageError}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
          <div className="p-4 text-white">
            <span className="bg-yellow-500 text-xs text-gray-900 font-bold px-2 py-1 rounded">View Details</span>
          </div>
        </div>
      </Link>
      
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg line-clamp-1 hover:text-yellow-400 transition-colors">
          <Link to={`/movies/${movie.id}`}>
            {movie.title}
          </Link>
        </h3>
        
        <div className="text-xs text-gray-400 mt-1">
          {formatReleaseDate(movie.releaseDate)}
        </div>

        {movie.genres && movie.genres.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {movie.genres.slice(0, 2).map((genre, index) => (
              <span key={index} className="inline-block bg-gray-800 text-gray-300 rounded px-2 py-1 text-xs">
                {genre}
              </span>
            ))}
            {movie.genres.length > 2 && (
              <span className="inline-block bg-gray-800 text-gray-300 rounded px-2 py-1 text-xs">
                +{movie.genres.length - 2}
              </span>
            )}
          </div>
        )}

        <div className="mt-2">
          {renderStars(movie.averageRating)}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;