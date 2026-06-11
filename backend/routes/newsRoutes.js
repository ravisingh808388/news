const express = require('express');
const { 
  getLatestNews, 
  getTrendingNews, 
  getNewsByCategory, 
  searchNews, 
  getPersonalizedFeed 
} = require('../controllers/newsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/latest', getLatestNews);
router.get('/trending', getTrendingNews);
router.get('/search', searchNews);
router.get('/category/:cat', getNewsByCategory);
router.get('/personalized', protect, getPersonalizedFeed);

module.exports = router;
