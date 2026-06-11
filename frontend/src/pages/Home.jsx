import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useNews from '../hooks/useNews';
import NewsCard from '../components/NewsCard';
import NewsSkeleton from '../components/NewsSkeleton';
import CategoryFilter from '../components/CategoryFilter';
import { FiTrendingUp } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const isTrending = window.location.pathname === '/trending';
  const endpoint = isTrending ? '/news/trending' : '/news/latest';
  const { articles, loading, error, refetch } = useNews(endpoint);

  return (
    <main className="main-content">
      {/* Hero Section */}
      {!isTrending && (
        <section className="hero-section glass-panel">
          <div className="container hero-container">
            <div className="hero-content animate-fade-in-up">
              <span className="badge badge-primary hero-badge">Stay Updated</span>
              <h1 className="hero-title">
                Your <span className="text-gradient">Personalized</span> News Experience
              </h1>
              <p className="hero-subtitle">
                Discover the latest headlines and trending stories from around the globe, curated just for you.
              </p>
            </div>
          </div>
        </section>
      )}

      <div className="container">
        {!isTrending && <CategoryFilter activeCategory="latest" />}

        <div className="section-header animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="section-title">
            {isTrending ? <><FiTrendingUp style={{ color: 'var(--accent)' }} /> Trending Now</> : 'Latest Headlines'}
          </h2>
        </div>

        {loading ? (
          <NewsSkeleton count={9} />
        ) : error ? (
          <div className="empty-state">
            <div className="empty-state-icon">⚠️</div>
            <h3>Failed to load news</h3>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={refetch}>Try Again</button>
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

export default Home;
