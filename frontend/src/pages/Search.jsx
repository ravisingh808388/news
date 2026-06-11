import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import NewsCard from '../components/NewsCard';
import NewsSkeleton from '../components/NewsSkeleton';
import { FiSearch } from 'react-icons/fi';
import './Search.css';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [inputVal, setInputVal] = useState(query);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError('');
    API.get('/news/search', { params: { q: query } })
      .then((res) => setArticles(res.data.articles || []))
      .catch((err) => setError(err.response?.data?.message || 'Search failed'))
      .finally(() => setLoading(false));
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputVal.trim()) setSearchParams({ q: inputVal.trim() });
  };

  return (
    <main className="main-content">
      <div className="container">
        <div className="search-page-header animate-fade-in-up">
          <h1 className="section-title">
            <FiSearch style={{ color: 'var(--primary-light)' }} />
            Search News
          </h1>

          <form onSubmit={handleSearch} className="search-page-form">
            <div className="search-page-input-wrapper">
              <FiSearch className="search-page-icon" />
              <input
                id="search-page-input"
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Search for news, topics, or keywords..."
                className="search-page-input"
                autoFocus
              />
              <button type="submit" id="search-page-submit" className="btn btn-primary search-page-btn">
                Search
              </button>
            </div>
          </form>
        </div>

        {query && (
          <div style={{ marginBottom: 20 }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
              {loading ? 'Searching...' : (
                <>{articles.length} results for <strong style={{ color: 'var(--text-primary)' }}>"{query}"</strong></>
              )}
            </p>
          </div>
        )}

        {!query && !loading && (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>Start searching</h3>
            <p>Enter a keyword to find news from top sources worldwide</p>
          </div>
        )}

        {loading ? (
          <NewsSkeleton count={6} />
        ) : error ? (
          <div className="empty-state">
            <div className="empty-state-icon">⚠️</div>
            <h3>Search failed</h3>
            <p>{error}</p>
          </div>
        ) : query && articles.length === 0 && !loading ? (
          <div className="empty-state">
            <div className="empty-state-icon">😕</div>
            <h3>No results found</h3>
            <p>Try different keywords or check the spelling</p>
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

export default Search;
