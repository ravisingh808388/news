const axios = require('axios');

const NEWSAPI_KEY = process.env.NEWSAPI_KEY;
const GNEWS_KEY = process.env.GNEWS_KEY;

// Map our standard categories to GNews categories
const gnewsCategoryMap = {
  general: 'general',
  technology: 'technology',
  business: 'business',
  sports: 'sports',
  entertainment: 'entertainment',
  health: 'health',
  science: 'science'
};

const fetchNewsAPI = async (endpoint, params = {}) => {
  if (!NEWSAPI_KEY || NEWSAPI_KEY === 'your_newsapi_key_here') return [];
  try {
    const res = await axios.get(`https://newsapi.org/v2/${endpoint}`, {
      params: { ...params, apiKey: NEWSAPI_KEY, language: 'en' }
    });
    return res.data.articles.map(article => ({
      articleId: Buffer.from(article.url || '').toString('base64'),
      title: article.title,
      description: article.description,
      url: article.url,
      urlToImage: article.urlToImage,
      source: article.source?.name,
      publishedAt: article.publishedAt,
      provider: 'NewsAPI'
    })).filter(a => a.title && a.url && a.urlToImage);
  } catch (error) {
    console.error('NewsAPI Error:', error.message);
    return [];
  }
};

const fetchGNews = async (endpoint, params = {}) => {
  if (!GNEWS_KEY || GNEWS_KEY === 'cf954e8daf11a5c56fb61a5ff353249b') return [];
  try {
    const res = await axios.get(`https://gnews.io/api/v4/${endpoint}`, {
      params: { ...params, apikey: GNEWS_KEY, lang: 'en' }
    });
    return res.data.articles.map(article => ({
      articleId: Buffer.from(article.url || '').toString('base64'),
      title: article.title,
      description: article.description,
      url: article.url,
      urlToImage: article.image,
      source: article.source?.name,
      publishedAt: article.publishedAt,
      provider: 'GNews'
    })).filter(a => a.title && a.url && a.urlToImage);
  } catch (error) {
    console.error('GNews Error:', error.message);
    return [];
  }
};

const mergeAndDeduplicate = (articles) => {
  const seen = new Set();
  return articles.filter(article => {
    // Basic deduplication by first 60 chars of title
    const key = article.title.substring(0, 60).toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

module.exports = {
  fetchNewsAPI,
  fetchGNews,
  mergeAndDeduplicate,
  gnewsCategoryMap
};
