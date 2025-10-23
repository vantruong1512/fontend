import { createBrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Upcoming from './pages/Upcoming';
import Search from './pages/Search';
import MovieDetail from './pages/MovieDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import TestLogin from './pages/TestLogin';
import DebugPassword from './components/DebugPassword';
import AdminDashboard from './pages/admin/Dashboard';
import AdminMovies from './pages/admin/Movies';
import AdminShowtimes from './pages/admin/Showtimes';
import MainLayout from './layouts/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Define routes
const router = createBrowserRouter([
  // Auth routes (without main layout)
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/test-login',
    element: <TestLogin />,
  },
  {
    path: '/debug-password',
    element: <DebugPassword />,
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      // Public routes with main layout (header, footer)
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/movies',
        element: <Movies />,
      },
      {
        path: '/upcoming',
        element: <Upcoming />,
      },
      {
        path: '/search',
        element: <Search />,
      },
      {
        path: '/movies/:id',
        element: <MovieDetail />,
      },
      // Protected admin routes with AdminLayout
      {
        path: '/admin',
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <AdminLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: '',
            element: <AdminDashboard />,
          },
          {
            path: 'movies',
            element: <AdminMovies />,
          },
          {
            path: 'showtimes',
            element: <AdminShowtimes />,
          },
        ],
      },
    ],
  },
]);

export default router;