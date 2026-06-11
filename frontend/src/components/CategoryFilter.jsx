import { Link } from 'react-router-dom';
import './CategoryFilter.css';

const CATEGORIES = [
  { id: 'general', label: 'General', icon: '🌐' },
  { id: 'technology', label: 'Technology', icon: '💻' },
  { id: 'business', label: 'Business', icon: '💼' },
  { id: 'sports', label: 'Sports', icon: '⚽' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
  { id: 'health', label: 'Health', icon: '🏥' },
  { id: 'science', label: 'Science', icon: '🔬' },
];

const CategoryFilter = ({ activeCategory }) => {
  return (
    <div className="category-scroll-wrapper">
      <div className="category-filter">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className={`category-pill ${activeCategory === cat.id ? 'active' : ''}`}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span className="cat-label">{cat.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
