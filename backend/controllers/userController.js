const supabase = require('../config/supabase');

const updateProfile = async (req, res) => {
  try {
    const { name } = req.body;
    const { data: user, error } = await supabase
      .from('users')
      .update({ name })
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ user: { _id: user.id, name: user.name, email: user.email, role: user.role, preferences: user.preferences } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update profile' });
  }
};

const updatePreferences = async (req, res) => {
  try {
    const { categories } = req.body;
    const preferences = { categories };
    const { data: user, error } = await supabase
      .from('users')
      .update({ preferences })
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ preferences: user.preferences });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update preferences' });
  }
};

const getBookmarks = async (req, res) => {
  try {
    const { data: bookmarks, error } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ bookmarks: bookmarks.map(b => ({
      articleId: b.article_id,
      title: b.title,
      description: b.description,
      url: b.url,
      urlToImage: b.url_to_image,
      source: b.source,
      publishedAt: b.published_at
    }))});
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch bookmarks' });
  }
};

const addBookmark = async (req, res) => {
  try {
    const article = req.body.article;
    const { error } = await supabase
      .from('bookmarks')
      .insert({
        user_id: req.user.id,
        article_id: article.articleId || article.url,
        title: article.title,
        description: article.description,
        url: article.url,
        url_to_image: article.urlToImage,
        source: article.source,
        published_at: article.publishedAt
      });
      
    // Ignore duplicate insert errors (code 23505)
    if (error && error.code !== '23505') throw error;
    
    res.status(201).json({ message: 'Bookmark added' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add bookmark' });
  }
};

const removeBookmark = async (req, res) => {
  try {
    const { url } = req.body;
    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .match({ user_id: req.user.id, url });
      
    if (error) throw error;
    res.json({ message: 'Bookmark removed' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove bookmark' });
  }
};

const getHistory = async (req, res) => {
  try {
    const { data: history, error } = await supabase
      .from('reading_history')
      .select('*')
      .eq('user_id', req.user.id)
      .order('read_at', { ascending: false })
      .limit(100);

    if (error) throw error;
    res.json({ history: history.map(h => ({
      articleId: h.article_id,
      title: h.title,
      description: h.description,
      url: h.url,
      urlToImage: h.url_to_image,
      source: h.source,
      publishedAt: h.published_at,
      readAt: h.read_at
    }))});
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history' });
  }
};

const addHistory = async (req, res) => {
  try {
    const article = req.body.article;
    
    // First check if it already exists to avoid duplicates taking up space, 
    // or just insert since we don't have unique constraint on reading history url
    await supabase.from('reading_history').delete().match({ user_id: req.user.id, url: article.url });
    
    const { error } = await supabase
      .from('reading_history')
      .insert({
        user_id: req.user.id,
        article_id: article.articleId || article.url,
        title: article.title,
        description: article.description,
        url: article.url,
        url_to_image: article.urlToImage,
        source: article.source,
        published_at: article.publishedAt
      });
      
    if (error) throw error;
    res.status(201).json({ message: 'History added' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add history' });
  }
};

const clearHistory = async (req, res) => {
  try {
    const { error } = await supabase
      .from('reading_history')
      .delete()
      .eq('user_id', req.user.id);
      
    if (error) throw error;
    res.json({ message: 'History cleared' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to clear history' });
  }
};

module.exports = {
  updateProfile,
  updatePreferences,
  getBookmarks,
  addBookmark,
  removeBookmark,
  getHistory,
  addHistory,
  clearHistory
};
