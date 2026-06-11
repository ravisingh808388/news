import { useState, useEffect } from 'react';
import API from '../../api/axios';
import toast from 'react-hot-toast';
import { FiGrid, FiPlus, FiTrash2, FiEdit2, FiX, FiCheck } from 'react-icons/fi';
import './Admin.css';

const DEFAULT_FORM = { name: '', label: '', icon: '📰', description: '', isActive: true, order: 0 };

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await API.get('/admin/categories');
      setCategories(res.data.categories || []);
    } catch {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const openEdit = (cat) => {
    setEditId(cat._id);
    setForm({ name: cat.name, label: cat.label, icon: cat.icon, description: cat.description, isActive: cat.isActive, order: cat.order });
    setShowForm(true);
  };

  const openCreate = () => {
    setEditId(null);
    setForm(DEFAULT_FORM);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
    setForm(DEFAULT_FORM);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) {
        await API.put(`/admin/categories/${editId}`, form);
        toast.success('Category updated');
      } else {
        await API.post('/admin/categories', form);
        toast.success('Category created');
      }
      closeForm();
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const deleteCategory = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await API.delete(`/admin/categories/${id}`);
      toast.success(`"${name}" deleted`);
      fetchCategories();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <main className="main-content">
      <div className="container">
        <div className="admin-header animate-fade-in-down">
          <h1 className="section-title"><FiGrid /> Category Management</h1>
          <button id="create-category-btn" className="btn btn-primary" onClick={openCreate}>
            <FiPlus /> New Category
          </button>
        </div>

        {/* Create/Edit Form */}
        {showForm && (
          <div className="glass-card animate-scale-in" style={{ padding: 24, marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700 }}>{editId ? 'Edit Category' : 'New Category'}</h3>
              <button id="close-cat-form-btn" className="btn btn-ghost" onClick={closeForm}><FiX /></button>
            </div>
            <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Name (slug)</label>
                <input className="form-input" placeholder="e.g. technology" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value.toLowerCase().replace(/\s+/g, '-') })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Display Label</label>
                <input className="form-input" placeholder="e.g. Technology" value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Icon (Emoji)</label>
                <input className="form-input" placeholder="e.g. 💻" value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Order</label>
                <input type="number" className="form-input" value={form.order}
                  onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })} />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Description</label>
                <input className="form-input" placeholder="Short description" value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={closeForm}>Cancel</button>
                <button type="submit" id="save-category-btn" className="btn btn-primary" disabled={saving}>
                  <FiCheck /> {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="glass-card admin-table-card animate-fade-in-up">
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Icon</th><th>Name</th><th>Label</th><th>Status</th><th>Order</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Loading...</td></tr>
                ) : categories.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                    No categories yet. Create one!
                  </td></tr>
                ) : categories.map((cat) => (
                  <tr key={cat._id}>
                    <td style={{ fontSize: 22 }}>{cat.icon}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{cat.name}</td>
                    <td style={{ fontWeight: 600 }}>{cat.label}</td>
                    <td>
                      <span className={`badge ${cat.isActive ? 'badge-success' : 'badge-warning'}`}>
                        {cat.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{cat.order}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          id={`edit-cat-${cat._id}`}
                          className="btn btn-ghost"
                          style={{ fontSize: 12, padding: '5px 10px' }}
                          onClick={() => openEdit(cat)}
                        >
                          <FiEdit2 size={12} /> Edit
                        </button>
                        <button
                          id={`delete-cat-${cat._id}`}
                          className="btn btn-danger"
                          style={{ fontSize: 12, padding: '5px 10px' }}
                          onClick={() => deleteCategory(cat._id, cat.label)}
                        >
                          <FiTrash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AdminCategories;
