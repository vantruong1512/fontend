import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { moviesApi } from '../lib/api';

interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate: string;
  endDate?: string;
  genres?: string[];
  averageRating?: number;
  backdropUrl?: string;
}

const Home: React.FC = () => {
  const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);
  const [upcoming, setUpcoming] = useState<Movie[]>([]);
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Fetch all movies first (since we have 7 movies in V2 migration)
        const allMoviesRes = await moviesApi.getAllMovies();
        const allMoviesData = allMoviesRes.data;
        
        // Filter now playing (movies that have been released and not ended)
        const today = new Date();
        const nowPlayingData = allMoviesData.filter((movie: Movie) => {
          const releaseDate = new Date(movie.releaseDate);
          const endDate = movie.endDate ? new Date(movie.endDate) : null;
          return releaseDate <= today && (!endDate || endDate >= today);
        });
        setNowPlaying(nowPlayingData);
        
        // Set the first movie with a backdrop as featured
        if (nowPlayingData.length > 0) {
          const withBackdrop = nowPlayingData.find((movie: Movie) => movie.backdropUrl);
          setFeaturedMovie(withBackdrop || nowPlayingData[0]);
        }
        
        // Filter upcoming movies (movies that will be released in the future)
        const upcomingData = allMoviesData.filter((movie: Movie) => {
          const releaseDate = new Date(movie.releaseDate);
          return releaseDate > today;
        });
        setUpcoming(upcomingData);
      } catch (err) {
        console.error('Error fetching movies:', err);
        setError('Failed to load movies. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMovies();
  }, []);

  // Function to format the release date
  const formatReleaseDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* Hero section with featured movie */}
      {featuredMovie && (
        <div className="relative">
          <div 
            className="h-[70vh] bg-cover bg-center"
            style={{
              backgroundImage: `url(${featuredMovie.backdropUrl || 'https://via.placeholder.com/1920x1080'})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-transparent"></div>
            <div className="container mx-auto px-4 h-full flex items-end pb-16 relative">
              <div className="max-w-2xl">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  {featuredMovie.title}
                </h1>
                {featuredMovie.genres && featuredMovie.genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredMovie.genres.map((genre, index) => (
                      <span key={index} className="inline-block bg-gray-800/80 text-gray-300 rounded px-2 py-1 text-sm">
                        {genre}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-gray-300 mb-6">
                  <span className="text-yellow-400">Release Date:</span> {formatReleaseDate(featuredMovie.releaseDate)}
                </p>
                <div className="flex gap-4">
                  <Link 
                    to={`/movies/${featuredMovie.id}`} 
                    className="inline-flex items-center px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium rounded-md transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                    Watch Trailer
                  </Link>
                  <Link 
                    to={`/movies/${featuredMovie.id}/booking`} 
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
      )}

      <div className="container mx-auto px-4 py-12">
        {/* Error message */}
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-white px-4 py-3 rounded mb-8">
            <p>{error}</p>
          </div>
        )}

        {/* Now Playing Section */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Now Playing</h2>
            <Link to="/movies" className="text-yellow-400 hover:text-yellow-500 text-sm font-medium">
              View All
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {Array(5).fill(0).map((_, index) => (
                <div key={index} className="aspect-[2/3] bg-gray-800 animate-pulse rounded-lg"></div>
              ))}
            </div>
          ) : nowPlaying.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {nowPlaying.slice(0, 5).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No movies currently playing.</p>
          )}
        </section>

        {/* Coming Soon Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Coming Soon</h2>
            <Link to="/upcoming" className="text-yellow-400 hover:text-yellow-500 text-sm font-medium">
              View All
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {Array(5).fill(0).map((_, index) => (
                <div key={index} className="aspect-[2/3] bg-gray-800 animate-pulse rounded-lg"></div>
              ))}
            </div>
          ) : upcoming.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {upcoming.slice(0, 5).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No upcoming movies.</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;