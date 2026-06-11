import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiSave, FiCheck } from 'react-icons/fi';
import './Profile.css';

const ALL_CATEGORIES = [
  { id: 'general',       label: 'General',       icon: '🌐' },
  { id: 'technology',    label: 'Technology',     icon: '💻' },
  { id: 'business',      label: 'Business',       icon: '💼' },
  { id: 'sports',        label: 'Sports',         icon: '⚽' },
  { id: 'entertainment', label: 'Entertainment',  icon: '🎬' },
  { id: 'health',        label: 'Health',         icon: '🏥' },
  { id: 'science',       label: 'Science',        icon: '🔬' },
];

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [selectedCats, setSelectedCats] = useState(user?.preferences?.categories || ['general']);
  const [profileLoading, setProfileLoading] = useState(false);
  const [prefLoading, setPrefLoading] = useState(false);

  const toggleCategory = (id) => {
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setProfileLoading(true);
    try {
      const res = await API.put('/user/profile', { name });
      updateUser(res.data.user);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setProfileLoading(false);
    }
  };

  const savePreferences = async () => {
    if (selectedCats.length === 0) {
      toast.error('Select at least one category');
      return;
    }
    setPrefLoading(true);
    try {
      const res = await API.put('/user/preferences', { categories: selectedCats });
      updateUser({ ...user, preferences: res.data.preferences });
      toast.success('Preferences saved! 🎯');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save preferences');
    } finally {
      setPrefLoading(false);
    }
  };

  return (
    <main className="main-content">
      <div className="container">
        <h1 className="section-title animate-fade-in-up" style={{ marginBottom: 32 }}>
          <FiUser style={{ color: 'var(--primary-light)' }} />
          My Profile
        </h1>

        <div className="profile-grid">
          <div className="glass-card profile-card animate-fade-in-up">
            <div className="profile-avatar-section">
              <div className="profile-avatar-large">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <h2 className="profile-name">{user?.name}</h2>
                <p className="profile-email">{user?.email}</p>
                {user?.role === 'admin' && (
                  <span className="badge badge-warning" style={{ marginTop: 6 }}>Admin</span>
                )}
              </div>
            </div>

            <div className="profile-divider" />

            <form onSubmit={saveProfile} className="profile-form">
              <h3 className="profile-section-title">Edit Profile</h3>

              <div className="form-group">
                <label className="form-label" htmlFor="profile-name">Display Name</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <FiUser style={{ position: 'absolute', left: 14, color: 'var(--text-muted)', pointerEvents: 'none' }} />
                  <input
                    id="profile-name"
                    type="text"
                    className="form-input"
                    style={{ paddingLeft: 40 }}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <FiMail style={{ position: 'absolute', left: 14, color: 'var(--text-muted)', pointerEvents: 'none' }} />
                  <input
                    type="email"
                    className="form-input"
                    style={{ paddingLeft: 40, opacity: 0.6 }}
                    value={user?.email}
                    disabled
                  />
                </div>
              </div>

              <button
                type="submit"
                id="save-profile-btn"
                className="btn btn-primary"
                disabled={profileLoading}
              >
                <FiSave />
                {profileLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>

          <div className="glass-card profile-card animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="profile-section-title">News Preferences</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 20 }}>
              Select categories you're interested in to personalize your feed
            </p>

            <div className="categories-grid">
              {ALL_CATEGORIES.map((cat) => {
                const active = selectedCats.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    id={`pref-cat-${cat.id}`}
                    className={`category-pref-btn ${active ? 'active' : ''}`}
                    onClick={() => toggleCategory(cat.id)}
                  >
                    <span className="cat-pref-icon">{cat.icon}</span>
                    <span className="cat-pref-label">{cat.label}</span>
                    {active && <FiCheck className="cat-pref-check" />}
                  </button>
                );
              })}
            </div>

            <button
              id="save-preferences-btn"
              className="btn btn-primary"
              onClick={savePreferences}
              disabled={prefLoading}
              style={{ marginTop: 24, width: '100%', justifyContent: 'center' }}
            >
              <FiSave />
              {prefLoading ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;
