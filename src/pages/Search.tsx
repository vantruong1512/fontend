import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { moviesApi } from '../lib/api';

interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate: string;
  genres?: string[];
  averageRating?: number;
}

const Search: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const query = searchParams.get('q') || '';

  useEffect(() => {
    if (query) {
      setSearchTerm(query);
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await moviesApi.searchMovies(searchQuery);
      setMovies(response.data);
    } catch (err) {
      console.error('Error searching movies:', err);
      setError('Failed to search movies. Please try again later.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm.trim() });
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchParams({});
    setMovies([]);
    setHasSearched(false);
    setError(null);
  };

  return (
    <div className="bg-gray-900 min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Page Header with Search */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">Search Movies</h1>
          
          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for movies by title..."
                className="w-full bg-gray-800 rounded-lg py-4 px-6 pl-14 text-white placeholder-gray-400 text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-400 absolute left-4 top-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchTerm && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-4 top-5 text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
            <button
              type="submit"
              className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium py-3 px-8 rounded-lg transition-colors"
              disabled={loading || !searchTerm.trim()}
            >
              {loading ? 'Searching...' : 'Search Movies'}
            </button>
          </form>
        </div>

        {/* Search Results */}
        {query && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">
                Search results for "{query}"
              </h2>
              {!loading && hasSearched && (
                <span className="text-gray-400 text-sm">
                  {movies.length} movie{movies.length !== 1 ? 's' : ''} found
                </span>
              )}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-white px-4 py-3 rounded mb-8">
            <p>{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array(10).fill(0).map((_, index) => (
              <div key={index} className="aspect-[2/3] bg-gray-800 animate-pulse rounded-lg"></div>
            ))}
          </div>
        )}

        {/* Search Results Grid */}
        {!loading && hasSearched && movies.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && hasSearched && movies.length === 0 && !error && (
          <div className="text-center py-12">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-24 w-24 text-gray-600 mx-auto mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h3 className="text-xl font-medium text-gray-400 mb-2">No movies found</h3>
            <p className="text-gray-500 mb-6">
              We couldn't find any movies matching "{query}".
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>Try searching with different keywords or check the spelling.</p>
              <p>
                Or browse{' '}
                <Link to="/movies" className="text-yellow-400 hover:text-yellow-500 underline">
                  all movies
                </Link>{' '}
                or{' '}
                <Link to="/upcoming" className="text-yellow-400 hover:text-yellow-500 underline">
                  upcoming releases
                </Link>
                .
              </p>
            </div>
          </div>
        )}

        {/* Initial State (No Search Yet) */}
        {!hasSearched && !query && (
          <div className="text-center py-12">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-24 w-24 text-gray-600 mx-auto mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h3 className="text-xl font-medium text-gray-400 mb-2">Search for movies</h3>
            <p className="text-gray-500 mb-8">
              Enter a movie title to find what you're looking for
            </p>
            
            {/* Popular searches or suggestions */}
            <div className="max-w-md mx-auto">
              <p className="text-sm text-gray-400 mb-4">Popular searches:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {['Action', 'Comedy', 'Drama', 'Horror', 'Romance'].map(genre => (
                  <button
                    key={genre}
                    onClick={() => {
                      setSearchTerm(genre);
                      setSearchParams({ q: genre });
                    }}
                    className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white px-3 py-1 rounded-md text-sm transition-colors"
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg mx-auto">
              <Link
                to="/movies"
                className="bg-gray-800 hover:bg-gray-700 rounded-lg p-6 transition-colors group"
              >
                <div className="text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-yellow-400 mx-auto mb-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <h4 className="text-white font-medium mb-1 group-hover:text-yellow-400 transition-colors">
                    Now Playing
                  </h4>
                  <p className="text-gray-400 text-sm">Browse current movies</p>
                </div>
              </Link>
              
              <Link
                to="/upcoming"
                className="bg-gray-800 hover:bg-gray-700 rounded-lg p-6 transition-colors group"
              >
                <div className="text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-purple-400 mx-auto mb-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <h4 className="text-white font-medium mb-1 group-hover:text-purple-400 transition-colors">
                    Coming Soon
                  </h4>
                  <p className="text-gray-400 text-sm">Discover upcoming movies</p>
                </div>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;