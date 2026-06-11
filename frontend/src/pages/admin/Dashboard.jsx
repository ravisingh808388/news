import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiUsers, FiGrid, FiUserCheck, FiUserPlus, FiActivity } from 'react-icons/fi';
import './Admin.css';

const StatCard = ({ icon, label, value, color, delay = 0 }) => (
  <div className="stat-card glass-card animate-fade-in-up" style={{ animationDelay: `${delay}s` }}>
    <div className="stat-icon" style={{ background: color + '22', color }}>{icon}</div>
    <div className="stat-body">
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/dashboard')
      .then((res) => {
        setStats(res.data.stats);
        setRecentUsers(res.data.recentUsers || []);
      })
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="main-content">
      <div className="container">
        <div className="admin-header animate-fade-in-down">
          <div>
            <h1 className="section-title">🛡️ Admin Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}>
              Overview of your NewsFlow platform
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/admin/users" id="admin-users-link" className="btn btn-secondary"><FiUsers /> Users</Link>
            <Link to="/admin/categories" id="admin-categories-link" className="btn btn-primary"><FiGrid /> Categories</Link>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="stats-grid">
          <StatCard icon={<FiUsers />} label="Total Users" value={stats?.totalUsers} color="#6C63FF" delay={0.05} />
          <StatCard icon={<FiUserCheck />} label="Regular Users" value={stats?.regularUsers} color="#10B981" delay={0.1} />
          <StatCard icon={<FiActivity />} label="New This Week" value={stats?.newUsersThisWeek} color="#06B6D4" delay={0.15} />
          <StatCard icon={<FiGrid />} label="Categories" value={stats?.totalCategories} color="#F59E0B" delay={0.2} />
        </div>

        {/* Recent Users */}
        <div className="glass-card admin-table-card animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          <div className="admin-table-header">
            <h2 className="admin-table-title"><FiUserPlus /> Recent Registrations</h2>
            <Link to="/admin/users" className="btn btn-ghost" style={{ fontSize: 13 }}>View All →</Link>
          </div>

          {loading ? (
            <div style={{ padding: 24 }}>
              {[...Array(5)].map((_, i) => (
                <div key={i} className="skeleton" style={{ height: 44, marginBottom: 8, borderRadius: 8 }} />
              ))}
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((u) => (
                    <tr key={u._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="user-mini-avatar">{u.name?.charAt(0)?.toUpperCase()}</div>
                          {u.name}
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{u.email}</td>
                      <td>
                        <span className={`badge ${u.role === 'admin' ? 'badge-warning' : 'badge-primary'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default AdminDashboard;
