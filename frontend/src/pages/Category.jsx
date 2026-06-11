import { useParams } from 'react-router-dom';
import useNews from '../hooks/useNews';
import NewsCard from '../components/NewsCard';
import NewsSkeleton from '../components/NewsSkeleton';
import CategoryFilter from '../components/CategoryFilter';

const Category = () => {
  const { cat } = useParams();
  const { articles, loading, error, refetch } = useNews(`/news/category/${cat}`);

  return (
    <main className="main-content">
      <div className="container">
        <CategoryFilter activeCategory={cat} />

        <div className="section-header animate-fade-in-up">
          <h1 className="section-title" style={{ textTransform: 'capitalize' }}>
            {cat} News
          </h1>
        </div>

        {loading ? (
          <NewsSkeleton count={9} />
        ) : error ? (
          <div className="empty-state">
            <div className="empty-state-icon">⚠️</div>
            <h3>Failed to load category</h3>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={refetch}>Try Again</button>
          </div>
        ) : articles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📰</div>
            <h3>No articles found</h3>
            <p>Could not find any news for {cat}</p>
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

export default Category;
