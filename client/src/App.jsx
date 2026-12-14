import { useEffect, useState } from 'react';
import {
  fetchIssues,
  fetchStats,
  createIssue,
  upvoteIssue,
  updateIssue,
  deleteIssue
} from './api/issuesApi';

const CATEGORY_ICONS = {
  Pothole: '🕳️',
  Streetlight: '💡',
  'Water Leak': '💧',
  Sanitation: '🗑️',
  'Traffic Hazard': '🚧',
  Other: '📌'
};

export default function App() {
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState({ total: 0, reported: 0, inProgress: 0, resolved: 0 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Pothole',
    severity: 'Medium',
    location: '',
    reportedBy: ''
  });
  const [error, setError] = useState('');

  async function loadData() {
    try {
      setLoading(true);
      setError('');
      const [issueList, statData] = await Promise.all([
        fetchIssues({
          search,
          status: statusFilter,
          category: categoryFilter,
          severity: severityFilter,
          sort: sortBy
        }),
        fetchStats()
      ]);
      setIssues(issueList);
      setStats(statData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [search, statusFilter, categoryFilter, severityFilter, sortBy]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      await createIssue(form);
      setForm({
        title: '',
        description: '',
        category: 'Pothole',
        severity: 'Medium',
        location: '',
        reportedBy: ''
      });
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="app-shell">
      {/* Top Navigation & Brand Logo */}
      <nav className="navbar">
        <div className="nav-inner">
          <div className="brand">
            <div className="brand-logo" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C7.58 2 4 5.58 4 10c0 5.25 8 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8z"
                  fill="url(#logoGrad)"
                />
                <circle cx="12" cy="10" r="3.2" fill="#ffffff" />
                <defs>
                  <linearGradient id="logoGrad" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#38bdf8" />
                    <stop offset="1" stopColor="#2563eb" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div>
              <span className="brand-name">TellTown</span>
              <span className="brand-tag">Civic Portal</span>
            </div>
          </div>
          <div className="nav-status">
            <span className="live-dot" /> Live Neighborhood Feed
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="hero">
        <div className="hero-inner">
          <span className="hero-eyebrow">Community Infrastructure &amp; Safety</span>
          <h1 className="hero-title">Report local hazards. Track real fixes.</h1>
          <p className="hero-subtitle">
            Spot a pothole, broken streetlight, or water leak? Pin it for your neighborhood,
            upvote urgent issues, and follow resolution progress in real time.
          </p>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Reports</span>
              <strong className="stat-value">{stats.total}</strong>
            </div>
            <div className="stat-card stat-reported">
              <span className="stat-label">Reported</span>
              <strong className="stat-value">{stats.reported}</strong>
            </div>
            <div className="stat-card stat-progress">
              <span className="stat-label">In Progress</span>
              <strong className="stat-value">{stats.inProgress}</strong>
            </div>
            <div className="stat-card stat-resolved">
              <span className="stat-label">Resolved</span>
              <strong className="stat-value">{stats.resolved}</strong>
            </div>
          </div>
        </div>
      </header>

      {/* Main Two-Column Content */}
      <main className="main-grid">
        {/* Left Column: Report Form */}
        <aside className="form-column">
          <form onSubmit={handleSubmit} className="panel form-panel">
            <div className="panel-header">
              <h2>Report a New Issue</h2>
              <p>Help maintenance crews locate and prioritize problems.</p>
            </div>

            <label className="field">
              <span>Issue Title *</span>
              <input
                placeholder="e.g., Deep pothole near Main St crosswalk"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </label>

            <label className="field">
              <span>Street / Landmark *</span>
              <input
                placeholder="e.g., 4th Avenue & Oak Street"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </label>

            <div className="field-row">
              <label className="field">
                <span>Category</span>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option>Pothole</option>
                  <option>Streetlight</option>
                  <option>Water Leak</option>
                  <option>Sanitation</option>
                  <option>Traffic Hazard</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="field">
                <span>Severity</span>
                <select
                  value={form.severity}
                  onChange={(e) => setForm({ ...form, severity: e.target.value })}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </label>
            </div>

            <label className="field">
              <span>Description *</span>
              <textarea
                rows="3"
                placeholder="Describe the hazard, size, or safety impact..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
              />
            </label>

            <label className="field">
              <span>Your Name (Optional)</span>
              <input
                placeholder="Anonymous Neighbor"
                value={form.reportedBy}
                onChange={(e) => setForm({ ...form, reportedBy: e.target.value })}
              />
            </label>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Submitting Report...' : '+ Submit Civic Report'}
            </button>
          </form>
        </aside>

        {/* Right Column: Filter Bar + Issue Cards */}
        <section className="feed-column">
          <div className="panel filter-panel">
            <input
              className="search-input"
              placeholder="🔍 Search by title, street, or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="filter-row">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All Statuses</option>
                <option value="Reported">Reported</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="All">All Categories</option>
                <option value="Pothole">Pothole</option>
                <option value="Streetlight">Streetlight</option>
                <option value="Water Leak">Water Leak</option>
                <option value="Sanitation">Sanitation</option>
                <option value="Traffic Hazard">Traffic Hazard</option>
                <option value="Other">Other</option>
              </select>

              <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
                <option value="All">All Severities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>

              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="upvotes">Most Upvoted</option>
              </select>
            </div>
          </div>

          {error && <div className="alert-error">⚠️ {error}</div>}

          {loading ? (
            <div className="empty-state">Loading neighborhood reports...</div>
          ) : issues.length === 0 ? (
            <div className="empty-state">
              <h3>No issues found</h3>
              <p>Try clearing your filters or submit the first report on the left.</p>
            </div>
          ) : (
            <div className="issue-list">
              {issues.map((item) => (
                <article key={item._id} className="issue-card">
                  <div className="issue-top">
                    <span className="category-pill">
                      {CATEGORY_ICONS[item.category] || '📌'} {item.category}
                    </span>
                    <div className="badges">
                      <span className={`badge severity-${item.severity.toLowerCase()}`}>
                        {item.severity}
                      </span>
                      <span
                        className={`badge status-${item.status.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="issue-title">{item.title}</h3>
                  <p className="issue-desc">{item.description}</p>

                  <div className="issue-meta">
                    <span>📍 {item.location}</span>
                    <span>👤 {item.reportedBy || 'Anonymous Neighbor'}</span>
                    <span>
                      🕒{' '}
                      {new Date(item.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  <div className="issue-actions">
                    <button
                      type="button"
                      className="btn-upvote"
                      onClick={async () => {
                        await upvoteIssue(item._id);
                        loadData();
                      }}
                    >
                      ▲ Upvote <span>{item.upvotes}</span>
                    </button>

                    {item.status !== 'Resolved' && (
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={async () => {
                          const nextStatus =
                            item.status === 'Reported' ? 'In Progress' : 'Resolved';
                          await updateIssue(item._id, { status: nextStatus });
                          loadData();
                        }}
                      >
                        {item.status === 'Reported' ? 'Mark In Progress' : 'Mark Resolved ✓'}
                      </button>
                    )}

                    <button
                      type="button"
                      className="btn-danger"
                      onClick={async () => {
                        await deleteIssue(item._id);
                        loadData();
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        TellTown Civic Issue Tracker · Built with MongoDB, Express, React &amp; Node.js
      </footer>
    </div>
  );
}
