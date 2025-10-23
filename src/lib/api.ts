import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: async (email: string, password: string) => {
    return await api.post('/auth/login', { email, password });
  },
  
  register: async (data: { email: string; password: string; fullName: string }) => {
    return await api.post('/auth/register', data);
  },
  
  getMe: async () => {
    return await api.get('/auth/me');
  }
};

export const moviesApi = {
  getAllMovies: async () => {
    return await api.get('/movies');
  },

  getMovieById: async (id: string) => {
    return await api.get(`/movies/${id}`);
  },

  getNowPlaying: async () => {
    return await api.get('/movies/now-playing');
  },

  getUpcoming: async () => {
    return await api.get('/movies/upcoming');
  },

  searchMovies: async (query: string) => {
    return await api.get(`/movies/search?q=${encodeURIComponent(query)}`);
  },

  getMovies: async (params?: any) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.size) queryParams.append('size', params.size.toString());
    if (params?.q) queryParams.append('q', params.q);
    if (params?.genre) queryParams.append('genre', params.genre);
    if (params?.rating) queryParams.append('rating', params.rating);
    
    return await api.get(`/movies?${queryParams.toString()}`);
  },

  // Admin CRUD operations using real backend endpoints
  getAdminMovies: async (params?: any) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.size) queryParams.append('size', params.size.toString());
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params?.sortDir) queryParams.append('sortDir', params.sortDir);
    if (params?.search) queryParams.append('search', params.search);
    
    return await api.get(`/admin/movies?${queryParams.toString()}`);
  },

  createMovie: async (movieData: any) => {
    const payload = {
      title: movieData.title,
      originalTitle: movieData.originalTitle,
      description: movieData.description,
      releaseDate: movieData.releaseDate,
      endDate: movieData.endDate,
      duration: movieData.duration,
      posterUrl: movieData.posterUrl,
      backdropUrl: movieData.backdropUrl,
      trailerUrl: movieData.trailerUrl
    };
    return await api.post('/admin/movies', payload);
  },

  updateMovie: async (id: string, movieData: any) => {
    const payload = {
      title: movieData.title,
      originalTitle: movieData.originalTitle,
      description: movieData.description,
      releaseDate: movieData.releaseDate,
      endDate: movieData.endDate,
      duration: movieData.duration,
      posterUrl: movieData.posterUrl,
      backdropUrl: movieData.backdropUrl,
      trailerUrl: movieData.trailerUrl
    };
    return await api.put(`/admin/movies/${id}`, payload);
  },

  deleteMovie: async (id: string) => {
    return await api.delete(`/admin/movies/${id}`);
  },

  uploadPoster: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    return await api.post('/admin/movies/upload-poster', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }
};

export const showtimesApi = {
  getShowtimes: async (params?: any) => {
    const queryParams = new URLSearchParams();
    if (params?.movieId) queryParams.append('movieId', params.movieId);
    if (params?.cinemaId) queryParams.append('cinemaId', params.cinemaId);
    if (params?.date) queryParams.append('date', params.date);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.size) queryParams.append('size', params.size.toString());
    
    return await api.get(`/showtimes?${queryParams.toString()}`);
  },

  getShowtimeById: async (id: string) => {
    return await api.get(`/showtimes/${id}`);
  },

  // Admin CRUD operations
  getAllShowtimes: async (params?: any) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.size) queryParams.append('size', params.size.toString());
    if (params?.q) queryParams.append('q', params.q);
    if (params?.status) queryParams.append('status', params.status);
    
    return await api.get(`/admin/showtimes?${queryParams.toString()}`);
  },

  createShowtime: async (showtimeData: any) => {
    return await api.post('/admin/showtimes', showtimeData);
  },

  updateShowtime: async (id: string, showtimeData: any) => {
    return await api.put(`/admin/showtimes/${id}`, showtimeData);
  },

  deleteShowtime: async (id: string) => {
    return await api.delete(`/admin/showtimes/${id}`);
  }
};

export const userApi = authApi;

export default api;