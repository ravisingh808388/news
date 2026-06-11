import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loader-container"><div className="loader"></div></div>;
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />;

  return children;
};

export default AdminRoute;
