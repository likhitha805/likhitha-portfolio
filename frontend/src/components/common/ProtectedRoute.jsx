import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingState from './LoadingState';

const ProtectedRoute = ({ children }) => {
  const { admin, isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingState label="Verifying Session..." fullScreen />;
  }

  if (!isAuthenticated || admin?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
