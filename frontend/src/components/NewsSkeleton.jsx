import './NewsSkeleton.css';

const NewsSkeleton = ({ count = 6 }) => {
  return (
    <div className="news-grid">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="news-card glass-card skeleton-card">
          <div className="skeleton-image skeleton shimmer"></div>
          <div className="news-card-content">
            <div className="skeleton-meta skeleton shimmer" style={{ width: '40%', height: 12, marginBottom: 12 }}></div>
            <div className="skeleton-title skeleton shimmer" style={{ width: '100%', height: 20, marginBottom: 8 }}></div>
            <div className="skeleton-title skeleton shimmer" style={{ width: '80%', height: 20, marginBottom: 16 }}></div>
            <div className="skeleton-desc skeleton shimmer" style={{ width: '100%', height: 14, marginBottom: 6 }}></div>
            <div className="skeleton-desc skeleton shimmer" style={{ width: '90%', height: 14 }}></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsSkeleton;
