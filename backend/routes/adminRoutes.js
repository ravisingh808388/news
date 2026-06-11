const express = require('express');
const { 
  getDashboardStats, 
  getUsers, 
  updateUserRole, 
  deleteUser,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { adminGuard } = require('../middleware/admin');

const router = express.Router();

// All admin routes are protected and require admin role
router.use(protect, adminGuard);

router.get('/dashboard', getDashboardStats);

router.route('/users')
  .get(getUsers);

router.route('/users/:id')
  .put(updateUserRole)
  .delete(deleteUser);

router.route('/categories')
  .get(getCategories)
  .post(createCategory);

router.route('/categories/:id')
  .put(updateCategory)
  .delete(deleteCategory);

module.exports = router;
