import { useState } from 'react';
import { FiBookmark, FiExternalLink } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';
import './NewsCard.css';

const NewsCard = ({ article, isBookmarked = false, onBookmarkChange }) => {
  const { user } = useAuth();
  const [bookmarked, setBookmarked] = useState(isBookmarked);

  const handleBookmark = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to bookmark articles');
      return;
    }

    try {
      if (bookmarked) {
        await API.delete('/user/bookmarks', { data: { url: article.url } });
        setBookmarked(false);
        toast.success('Removed from bookmarks');
      } else {
        await API.post('/user/bookmarks', { article });
        setBookmarked(true);
        toast.success('Added to bookmarks');
      }
      if (onBookmarkChange) onBookmarkChange();
    } catch (err) {
      toast.error('Failed to update bookmark');
    }
  };

  const handleRead = () => {
    if (user) {
      API.post('/user/history', { article }).catch(() => {});
    }
  };

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <a 
      href={article.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="news-card glass-card animate-scale-in"
      onClick={handleRead}
    >
      <div className="news-card-image-wrapper">
        <img 
          src={article.urlToImage} 
          alt={article.title} 
          className="news-card-image"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=NewsFlow'; }}
        />
        <div className="news-card-provider badge badge-primary">{article.provider}</div>
        <button 
          className={`bookmark-btn ${bookmarked ? 'active' : ''}`} 
          onClick={handleBookmark}
          aria-label="Bookmark"
        >
          <FiBookmark className={bookmarked ? 'fill-current' : ''} />
        </button>
      </div>
      
      <div className="news-card-content">
        <div className="news-card-meta">
          <span className="news-card-source">{article.source || 'Unknown Source'}</span>
          <span className="news-card-date">{formattedDate}</span>
        </div>
        
        <h3 className="news-card-title">{article.title}</h3>
        <p className="news-card-description">{article.description}</p>
        
        <div className="news-card-footer">
          <span className="read-more">Read article <FiExternalLink /></span>
        </div>
      </div>
    </a>
  );
};

export default NewsCard;
