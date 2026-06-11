const express = require('express');
const { 
  updateProfile, 
  updatePreferences, 
  getBookmarks, 
  addBookmark, 
  removeBookmark,
  getHistory,
  addHistory,
  clearHistory
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/profile')
  .put(protect, updateProfile);

router.route('/preferences')
  .put(protect, updatePreferences);

router.route('/bookmarks')
  .get(protect, getBookmarks)
  .post(protect, addBookmark)
  .delete(protect, removeBookmark);

router.route('/history')
  .get(protect, getHistory)
  .post(protect, addHistory)
  .delete(protect, clearHistory);

module.exports = router;
