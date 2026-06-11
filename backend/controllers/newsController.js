const { fetchNewsAPI, fetchGNews, mergeAndDeduplicate, gnewsCategoryMap } = require('../utils/newsAggregator');
const supabase = require('../config/supabase');

const getLatestNews = async (req, res) => {
  try {
    const p1 = fetchNewsAPI('top-headlines', { country: 'us' });
    const p2 = fetchGNews('top-headlines', { country: 'us' });
    const [news1, news2] = await Promise.all([p1, p2]);
    res.json({ articles: mergeAndDeduplicate([...news1, ...news2]) });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch latest news' });
  }
};

const getTrendingNews = async (req, res) => {
  try {
    const p1 = fetchNewsAPI('everything', { q: 'trending', sortBy: 'popularity' });
    const p2 = fetchGNews('search', { q: 'trending' });
    const [news1, news2] = await Promise.all([p1, p2]);
    res.json({ articles: mergeAndDeduplicate([...news1, ...news2]) });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch trending news' });
  }
};

const getNewsByCategory = async (req, res) => {
  try {
    const { cat } = req.params;
    const p1 = fetchNewsAPI('top-headlines', { country: 'us', category: cat });
    const gnewsCat = gnewsCategoryMap[cat] || cat;
    const p2 = fetchGNews('top-headlines', { country: 'us', topic: gnewsCat });
    const [news1, news2] = await Promise.all([p1, p2]);
    res.json({ articles: mergeAndDeduplicate([...news1, ...news2]) });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch category news' });
  }
};

const searchNews = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json({ articles: [] });
    const p1 = fetchNewsAPI('everything', { q });
    const p2 = fetchGNews('search', { q });
    const [news1, news2] = await Promise.all([p1, p2]);
    res.json({ articles: mergeAndDeduplicate([...news1, ...news2]) });
  } catch (error) {
    res.status(500).json({ message: 'Failed to search news' });
  }
};

const getPersonalizedFeed = async (req, res) => {
  try {
    const user = req.user;
    const categories = user.preferences?.categories || ['general'];
    
    // Fetch a bit from each category to build a personalized feed
    const fetchPromises = [];
    categories.forEach(cat => {
      fetchPromises.push(fetchNewsAPI('top-headlines', { country: 'us', category: cat, pageSize: 5 }));
      const gnewsCat = gnewsCategoryMap[cat] || cat;
      fetchPromises.push(fetchGNews('top-headlines', { country: 'us', topic: gnewsCat, max: 5 }));
    });

    const results = await Promise.all(fetchPromises);
    const combined = results.flat();
    
    // Shuffle and deduplicate
    const shuffled = combined.sort(() => 0.5 - Math.random());
    res.json({ articles: mergeAndDeduplicate(shuffled) });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch personalized feed' });
  }
};

module.exports = {
  getLatestNews,
  getTrendingNews,
  getNewsByCategory,
  searchNews,
  getPersonalizedFeed
};
