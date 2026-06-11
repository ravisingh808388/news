import { useState, useEffect } from 'react';
import API from '../api/axios';
import { FiClock, FiTrash2, FiExternalLink } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './History.css';

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });
};

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = await API.get('/user/history');
      setHistory(res.data.history || []);
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    if (!window.confirm('Clear all reading history?')) return;
    try {
      await API.delete('/user/history');
      setHistory([]);
      toast.success('History cleared');
    } catch {
      toast.error('Failed to clear history');
    }
  };

  useEffect(() => { fetchHistory(); }, []);

  return (
    <main className="main-content">
      <div className="container">
        <div className="section-header animate-fade-in-up" style={{ marginBottom: 24 }}>
          <h1 className="section-title">
            <FiClock style={{ color: 'var(--accent)' }} />
            Reading History
          </h1>
          {history.length > 0 && (
            <button id="clear-history-btn" className="btn btn-danger" onClick={clearHistory}>
              <FiTrash2 /> Clear All
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="skeleton history-skeleton" />
            ))}
          </div>
        ) : history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📖</div>
            <h3>No reading history</h3>
            <p>Articles you read will appear here so you can revisit them</p>
          </div>
        ) : (
          <div className="history-list stagger-children">
            {history.map((article, i) => (
              <a
                key={`${article.url}-${i}`}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="history-item glass-card animate-fade-in-up"
              >
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="history-thumb"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
                <div className="history-content">
                  <span className="history-source">{article.source || 'Unknown source'}</span>
                  <h3 className="history-title">{article.title}</h3>
                  <div className="history-meta">
                    <FiClock size={11} />
                    <span>{formatDate(article.readAt)}</span>
                  </div>
                </div>
                <FiExternalLink className="history-ext-icon" />
              </a>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default History;
