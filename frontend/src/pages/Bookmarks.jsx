import { useState, useEffect } from 'react';
import API from '../api/axios';
import NewsCard from '../components/NewsCard';
import NewsSkeleton from '../components/NewsSkeleton';
import { FiBookmark } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = async () => {
    setLoading(true);
    try {
      const res = await API.get('/user/bookmarks');
      setBookmarks(res.data.bookmarks || []);
    } catch (err) {
      toast.error('Failed to load bookmarks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookmarks(); }, []);

  return (
    <main className="main-content">
      <div className="container">
        <div className="section-header animate-fade-in-up" style={{ marginBottom: 24 }}>
          <h1 className="section-title">
            <FiBookmark style={{ color: 'var(--primary-light)' }} />
            Bookmarks
          </h1>
          {bookmarks.length > 0 && (
            <span className="badge badge-primary">{bookmarks.length} saved</span>
          )}
        </div>

        {loading ? (
          <NewsSkeleton count={6} />
        ) : bookmarks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔖</div>
            <h3>No bookmarks yet</h3>
            <p>Save articles you want to read later by clicking the bookmark icon on any article card</p>
          </div>
        ) : (
          <div className="news-grid stagger-children">
            {bookmarks.map((article) => (
              <NewsCard
                key={article.articleId || article.url}
                article={article}
                isBookmarked={true}
                onBookmarkChange={fetchBookmarks}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Bookmarks;
