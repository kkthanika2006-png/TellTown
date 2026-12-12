import { useEffect, useState } from 'react';
import {
  fetchIssues,
  fetchStats,
  createIssue,
  upvoteIssue,
  updateIssue,
  deleteIssue
} from './api/issuesApi';

export default function App() {
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState({ total: 0, reported: 0, inProgress: 0, resolved: 0 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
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
      setError('');
      const [issueList, statData] = await Promise.all([
        fetchIssues({ search, status: statusFilter }),
        fetchStats()
      ]);
      setIssues(issueList);
      setStats(statData);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, [search, statusFilter]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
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
    }
  }

  return (
    <main className="container">
      <header>
        <h1>TellTown</h1>
        <p>Civic Issue &amp; Hazard Tracker</p>
      </header>

      <section className="stats">
        <span>Total: {stats.total}</span>
        <span>Reported: {stats.reported}</span>
        <span>In Progress: {stats.inProgress}</span>
        <span>Resolved: {stats.resolved}</span>
      </section>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="card">
        <h2>Report an Issue</h2>
        <input
          placeholder="Issue title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          placeholder="Location / Street / Landmark"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          required
        />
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
        <select
          value={form.severity}
          onChange={(e) => setForm({ ...form, severity: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
        <textarea
          placeholder="Describe the issue"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <button type="submit">Submit Issue</button>
      </form>

      <section className="filters">
        <input
          placeholder="Search issues..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Reported">Reported</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </section>

      <section className="list">
        {issues.map((item) => (
          <article key={item._id} className="card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>
              {item.location} · {item.category} · {item.severity} · {item.status}
            </small>
            <div className="actions">
              <button
                onClick={async () => {
                  await upvoteIssue(item._id);
                  loadData();
                }}
              >
                Upvote ({item.upvotes})
              </button>
              <button
                onClick={async () => {
                  const nextStatus =
                    item.status === 'Reported' ? 'In Progress' : 'Resolved';
                  await updateIssue(item._id, { status: nextStatus });
                  loadData();
                }}
              >
                Advance Status
              </button>
              <button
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
      </section>
    </main>
  );
}
