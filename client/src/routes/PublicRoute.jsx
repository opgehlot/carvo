import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const PublicRoute = ({ children }) => {
  const { user, loading, getRedirectPath } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (user) {
    return <Navigate to={getRedirectPath()} replace />;
  }

  return children;
};

export default PublicRoute;
