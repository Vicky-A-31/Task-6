import { Navigate, createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider, AuthContext} from './context/AuthContext';
import { useContext } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';

function AppRoutes() {
  const { user } = useContext(AuthContext);

  const router = createBrowserRouter([
    {
      path: "/login",
      element: !user ? <Login /> : <Navigate to="/home" replace />
    },
    {
      path: "/signup",
      element: !user ? <Signup /> : <Navigate to="/home" replace />
    },
    {
      path: "/home",
      element: (
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      )
    },
    {
      path: "/",
      element: <Navigate to="/login" replace />
    },
    {
      path: "*",
      element: <Navigate to="/login" replace />
    }
  ])

  return (
    <RouterProvider router={router} />
  );
}

function App() {
  return (    
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
  );
}

export default App;