const supabase = require('../config/supabase');

const getDashboardStats = async (req, res) => {
  try {
    const { count: totalUsers } = await supabase.from('users').select('*', { count: 'exact', head: true });
    const { count: regularUsers } = await supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'user');
    
    // New users this week
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    const { count: newUsersThisWeek } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', lastWeek.toISOString());

    const { count: totalCategories } = await supabase.from('categories').select('*', { count: 'exact', head: true });

    const { data: recentUsers } = await supabase
      .from('users')
      .select('id, name, email, role, created_at')
      .order('created_at', { ascending: false })
      .limit(5);

    res.json({
      stats: { totalUsers, regularUsers, newUsersThisWeek, totalCategories },
      recentUsers: recentUsers.map(u => ({ ...u, _id: u.id, createdAt: u.created_at }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
};

const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 15;
    const start = (page - 1) * limit;
    const end = start + limit - 1;

    const { data: users, count, error } = await supabase
      .from('users')
      .select('id, name, email, role, is_active, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(start, end);

    if (error) throw error;
    res.json({ users: users.map(u => ({ ...u, _id: u.id, isActive: u.is_active, createdAt: u.created_at })), total: count });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
};

const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role, isActive } = req.body;
    
    const updates = {};
    if (role) updates.role = role;
    if (isActive !== undefined) updates.is_active = isActive;

    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', id);

    if (error) throw error;
    res.json({ message: 'User updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update user' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase.from('users').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user' });
  }
};

const getCategories = async (req, res) => {
  try {
    const { data: categories, error } = await supabase
      .from('categories')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) throw error;
    res.json({ categories: categories.map(c => ({ ...c, _id: c.id, isActive: c.is_active, order: c.order_index })) });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch categories' });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, label, icon, description, isActive, order } = req.body;
    const { data: category, error } = await supabase
      .from('categories')
      .insert({ name, label, icon, description, is_active: isActive !== false, order_index: order || 0 })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ category: { ...category, _id: category.id } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create category' });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, label, icon, description, isActive, order } = req.body;
    
    const updates = {};
    if (name) updates.name = name;
    if (label) updates.label = label;
    if (icon !== undefined) updates.icon = icon;
    if (description !== undefined) updates.description = description;
    if (isActive !== undefined) updates.is_active = isActive;
    if (order !== undefined) updates.order_index = order;

    const { data: category, error } = await supabase
      .from('categories')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json({ category: { ...category, _id: category.id } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update category' });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete category' });
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  updateUserRole,
  deleteUser,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
