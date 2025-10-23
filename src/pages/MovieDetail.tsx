import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { moviesApi } from '../lib/api';

interface Person {
  id: number;
  name: string;
  photoUrl: string;
  role: string;
}

interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  synopsis: string;
  releaseDate: string;
  endDate: string | null;
  durationMins: number;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  genres: string[];
  directors: Person[];
  actors: Person[];
  averageRating: number | null;
}

const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const movieId = parseInt(id);
        const response = await moviesApi.getMovieById(movieId.toString());
        setMovie(response.data);
      } catch (err) {
        console.error('Error fetching movie details:', err);
        setError('Failed to load movie details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMovie();
    // Reset scroll position when movie ID changes
    window.scrollTo(0, 0);
  }, [id]);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'TBA';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  // Extract YouTube video ID from URL
  const getYouTubeId = (url: string) => {
    if (!url) return null;
    
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    
    return (match && match[2].length === 11) ? match[2] : null;
  };

  return (
    <div className="bg-gray-900 min-h-screen pb-12">
      {loading ? (
        <div className="container mx-auto px-4 py-16">
          <div className="animate-pulse">
            <div className="h-96 bg-gray-800 rounded-lg mb-8"></div>
            <div className="h-8 bg-gray-800 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-800 rounded w-1/2 mb-8"></div>
            <div className="h-32 bg-gray-800 rounded mb-8"></div>
          </div>
        </div>
      ) : error ? (
        <div className="container mx-auto px-4 py-16">
          <div className="bg-red-900/50 border border-red-700 text-white px-4 py-3 rounded">
            <p>{error}</p>
            <p className="mt-2">
              <Link to="/" className="text-yellow-400 hover:underline">Return to home page</Link>
            </p>
          </div>
        </div>
      ) : movie ? (
        <>
          {/* Backdrop Header */}
          <div 
            className="h-[70vh] bg-cover bg-center relative"
            style={{
              backgroundImage: `url(${movie.backdropUrl || movie.posterUrl || 'https://via.placeholder.com/1920x1080'})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
            <div className="container mx-auto px-4 h-full flex items-end relative pb-8">
              <div className="md:flex gap-8 items-end">
                {/* Poster */}
                <div className="hidden md:block w-64 rounded-lg overflow-hidden shadow-xl transform translate-y-16">
                  <img 
                    src={movie.posterUrl || 'https://via.placeholder.com/300x450'} 
                    alt={`${movie.title} poster`} 
                    className="w-full h-auto"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450?text=No+Image';
                    }}
                  />
                </div>
                
                {/* Movie Info */}
                <div className="flex-1 text-white">
                  <h1 className="text-4xl md:text-5xl font-bold mb-2">{movie.title}</h1>
                  {movie.originalTitle && movie.originalTitle !== movie.title && (
                    <h2 className="text-xl text-gray-300 mb-4">{movie.originalTitle}</h2>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {movie.genres.map((genre, index) => (
                      <span key={index} className="inline-block bg-gray-800/80 text-gray-300 rounded px-2 py-1 text-sm">
                        {genre}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-300 mb-6">
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {formatDate(movie.releaseDate)}
                    </div>
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {formatDuration(movie.durationMins)}
                    </div>
                    {movie.averageRating && (
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-1" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {movie.averageRating.toFixed(1)}/5
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setShowTrailer(true)}
                      className="inline-flex items-center px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium rounded-md transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                      Watch Trailer
                    </button>
                    <Link 
                      to={`/movies/${movie.id}/booking`} 
                      className="inline-flex items-center px-6 py-3 bg-purple-700 hover:bg-purple-800 text-white font-medium rounded-md transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 3a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 13.846 4.632 15 6 15h10a1 1 0 000-2H6l.5-.5 1.5-1.5h6.161a1 1 0 00.968-.747l1.452-5.805A1 1 0 0016 4H4.764L4.38 2.57A1 1 0 003.5 2H3z" clipRule="evenodd" />
                      </svg>
                      Book Tickets
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Mobile Poster (only on small screens) */}
          <div className="md:hidden container mx-auto px-4 -mt-16 mb-8">
            <div className="w-40 mx-auto rounded-lg overflow-hidden shadow-xl">
              <img 
                src={movie.posterUrl || 'https://via.placeholder.com/300x450'} 
                alt={`${movie.title} poster`} 
                className="w-full h-auto"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450?text=No+Image';
                }}
              />
            </div>
          </div>
          
          {/* Content */}
          <div className="container mx-auto px-4 mt-16">
            <div className="md:grid md:grid-cols-3 md:gap-12">
              <div className="md:col-span-2">
                {/* Synopsis */}
                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-white mb-4">Synopsis</h2>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {movie.synopsis}
                  </p>
                </section>
                
                {/* Cast */}
                {movie.actors && movie.actors.length > 0 && (
                  <section className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-4">Cast</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {movie.actors.map(actor => (
                        <div key={actor.id} className="bg-gray-800 rounded-lg overflow-hidden">
                          <div className="aspect-[3/4] overflow-hidden">
                            <img 
                              src={actor.photoUrl || 'https://via.placeholder.com/300x400?text=No+Photo'} 
                              alt={actor.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x400?text=No+Photo';
                              }}
                            />
                          </div>
                          <div className="p-3">
                            <h3 className="font-medium text-white text-sm">{actor.name}</h3>
                            <p className="text-gray-400 text-xs">Actor</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
              
              <div>
                {/* Directors */}
                {movie.directors && movie.directors.length > 0 && (
                  <section className="mb-8">
                    <h2 className="text-xl font-bold text-white mb-3">Directors</h2>
                    <div className="space-y-4">
                      {movie.directors.map(director => (
                        <div key={director.id} className="flex items-center">
                          <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                            <img 
                              src={director.photoUrl || 'https://via.placeholder.com/100x100?text=No+Photo'} 
                              alt={director.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100x100?text=No+Photo';
                              }}
                            />
                          </div>
                          <div>
                            <h3 className="font-medium text-white">{director.name}</h3>
                            <p className="text-gray-400 text-sm">Director</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
                
                {/* Movie Info */}
                <section className="bg-gray-800 rounded-lg p-6 mb-8">
                  <h2 className="text-xl font-bold text-white mb-4">Movie Info</h2>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-gray-400">Release Date:</span>
                      <span className="text-white ml-2">{formatDate(movie.releaseDate)}</span>
                    </div>
                    {movie.endDate && (
                      <div>
                        <span className="text-gray-400">End Date:</span>
                        <span className="text-white ml-2">{formatDate(movie.endDate)}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-gray-400">Runtime:</span>
                      <span className="text-white ml-2">{formatDuration(movie.durationMins)}</span>
                    </div>
                    {movie.genres && movie.genres.length > 0 && (
                      <div>
                        <span className="text-gray-400">Genres:</span>
                        <span className="text-white ml-2">{movie.genres.join(', ')}</span>
                      </div>
                    )}
                    {movie.averageRating && (
                      <div>
                        <span className="text-gray-400">User Rating:</span>
                        <span className="text-white ml-2">{movie.averageRating.toFixed(1)}/5</span>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </div>
          </div>
          
          {/* Trailer Modal */}
          {showTrailer && movie.trailerUrl && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
              <div className="relative w-full max-w-4xl">
                <button 
                  className="absolute -top-10 right-0 text-white hover:text-yellow-400 transition-colors"
                  onClick={() => setShowTrailer(false)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    src={`https://www.youtube.com/embed/${getYouTubeId(movie.trailerUrl)}?autoplay=1`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Embedded YouTube video"
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </div>
          )}
        </>
      ) : null}
    </div>
  );
};

export default MovieDetail;