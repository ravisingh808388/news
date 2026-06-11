import useNews from '../hooks/useNews';
import NewsCard from '../components/NewsCard';
import NewsSkeleton from '../components/NewsSkeleton';
import { Link } from 'react-router-dom';
import { FiStar, FiSettings } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Personalized = () => {
  const { user } = useAuth();
  const { articles, loading, error, refetch } = useNews('/news/personalized');

  const categories = user?.preferences?.categories || ['general'];

  return (
    <main className="main-content">
      <div className="container">
        <div className="section-header animate-fade-in-up" style={{ marginBottom: 8 }}>
          <h1 className="section-title">
            <FiStar style={{ color: 'var(--accent-warm)' }} />
            Your Personal Feed
          </h1>
          <Link to="/profile" id="edit-preferences-btn" className="btn btn-secondary">
            <FiSettings /> Edit Preferences
          </Link>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 24 }}>
          Based on your interests:{' '}
          {categories.map((c) => (
            <span key={c} className="badge badge-primary" style={{ marginRight: 4, textTransform: 'capitalize' }}>{c}</span>
          ))}
        </p>

        {loading ? (
          <NewsSkeleton count={9} />
        ) : error ? (
          <div className="empty-state">
            <div className="empty-state-icon">⚠️</div>
            <h3>Failed to load feed</h3>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={refetch}>Retry</button>
          </div>
        ) : articles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🌟</div>
            <h3>No personalized content yet</h3>
            <p>Update your interests in Profile to get a tailored feed</p>
            <Link to="/profile" className="btn btn-primary">Update Preferences</Link>
          </div>
        ) : (
          <div className="news-grid stagger-children">
            {articles.map((article) => (
              <NewsCard key={article.articleId} article={article} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Personalized;
