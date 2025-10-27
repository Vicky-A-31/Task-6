import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  return (
    <>
    {
      loading && <div className="loading">Loading...</div> 
    }
    { !loading && (user ? children : <Navigate to="/login" replace />) }
    </>
  )
};

export default ProtectedRoute;