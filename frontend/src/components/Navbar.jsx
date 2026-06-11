import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon, FiSearch, FiUser, FiLogOut, FiBookmark, FiClock, FiStar, FiShield } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">NF</div>
          <span className="logo-text">NewsFlow</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/trending" className="nav-link">Trending</Link>
          {user && <Link to="/personalized" className="nav-link"><FiStar /> For You</Link>}
        </div>

        <div className="navbar-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          
          <Link to="/search" className="nav-icon-btn" aria-label="Search">
            <FiSearch />
          </Link>

          {user ? (
            <div className="dropdown">
              <button className="user-avatar-btn">
                {user.name?.charAt(0).toUpperCase()}
              </button>
              <div className="dropdown-menu glass-card">
                <div className="dropdown-header">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                  {user.role === 'admin' && <span className="badge badge-warning" style={{marginTop: 4, display: 'inline-block'}}>Admin</span>}
                </div>
                <div className="dropdown-divider"></div>
                <Link to="/profile" className="dropdown-item"><FiUser /> Profile</Link>
                <Link to="/bookmarks" className="dropdown-item"><FiBookmark /> Bookmarks</Link>
                <Link to="/history" className="dropdown-item"><FiClock /> History</Link>
                {user.role === 'admin' && (
                  <>
                    <div className="dropdown-divider"></div>
                    <Link to="/admin" className="dropdown-item" style={{color: 'var(--accent)'}}><FiShield /> Admin Dashboard</Link>
                  </>
                )}
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="dropdown-item text-danger"><FiLogOut /> Logout</button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-ghost">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
