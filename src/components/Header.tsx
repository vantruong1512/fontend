import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-gradient-to-r from-purple-900 to-indigo-800 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h18M3 16h18" />
              </svg>
              <span className="ml-2 text-xl font-bold text-white">E-Cinema</span>
            </Link>
          </div>

          {/* Navigation for desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-200 hover:text-white text-sm font-medium">Home</Link>
            <Link to="/movies" className="text-gray-200 hover:text-white text-sm font-medium">Movies</Link>
            <Link to="/upcoming" className="text-gray-200 hover:text-white text-sm font-medium">Coming Soon</Link>
          </nav>

          {/* Search bar */}
          <div className="hidden md:flex items-center">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search movies..."
                className="bg-gray-700 rounded-full py-2 px-4 pl-10 text-sm text-white w-64 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute left-3 top-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>

          {/* User menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center text-sm font-medium text-white hover:text-gray-200 focus:outline-none"
                >
                  <span className="mr-1">{user.fullName}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 py-2 w-48 bg-white rounded-md shadow-xl z-20">
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                    <Link to="/bookings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>My Bookings</Link>
                    {user.role === 'ROLE_ADMIN' && (
                      <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Admin Dashboard</Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-x-4">
                <Link to="/login" className="text-white hover:text-gray-200 font-medium text-sm">Sign In</Link>
                <Link to="/register" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium py-2 px-4 rounded-md text-sm transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              className="text-gray-200 hover:text-white focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <div className="flex flex-col space-y-3">
              <Link to="/" className="text-gray-200 hover:text-white text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/movies" className="text-gray-200 hover:text-white text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Movies</Link>
              <Link to="/upcoming" className="text-gray-200 hover:text-white text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Coming Soon</Link>
              
              {/* Search on mobile */}
              <form onSubmit={handleSearch} className="relative mt-3">
                <input
                  type="text"
                  placeholder="Search movies..."
                  className="bg-gray-700 rounded-full py-2 px-4 pl-10 text-sm text-white w-full focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute left-3 top-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </form>
              
              {/* User links on mobile */}
              <div className="pt-4 border-t border-gray-700">
                {user ? (
                  <>
                    <div className="text-white font-medium mb-2">Hi, {user.fullName}</div>
                    <Link to="/profile" className="block text-gray-200 hover:text-white text-sm font-medium py-1" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                    <Link to="/bookings" className="block text-gray-200 hover:text-white text-sm font-medium py-1" onClick={() => setIsMenuOpen(false)}>My Bookings</Link>
                    {user.role === 'ROLE_ADMIN' && (
                      <Link to="/admin" className="block text-gray-200 hover:text-white text-sm font-medium py-1" onClick={() => setIsMenuOpen(false)}>Admin Dashboard</Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left text-gray-200 hover:text-white text-sm font-medium py-1"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="flex space-x-4">
                    <Link to="/login" className="text-gray-200 hover:text-white text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Sign In</Link>
                    <Link to="/register" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium py-1 px-3 rounded-md text-sm transition-colors" onClick={() => setIsMenuOpen(false)}>
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;