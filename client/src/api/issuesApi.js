const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchIssues(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val && val !== 'All') query.set(key, val);
  });
  const qs = query.toString() ? `?${query.toString()}` : '';
  const res = await fetch(`${BASE_URL}/issues${qs}`);
  if (!res.ok) throw new Error('Failed to load issues');
  return res.json();
}

export async function fetchStats() {
  const res = await fetch(`${BASE_URL}/issues/stats`);
  if (!res.ok) throw new Error('Failed to load stats');
  return res.json();
}

export async function createIssue(payload) {
  const res = await fetch(`${BASE_URL}/issues`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to create issue');
  return data;
}

export async function upvoteIssue(id) {
  const res = await fetch(`${BASE_URL}/issues/${id}/upvote`, { method: 'PATCH' });
  if (!res.ok) throw new Error('Failed to upvote issue');
  return res.json();
}

export async function updateIssue(id, payload) {
  const res = await fetch(`${BASE_URL}/issues/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to update issue');
  return res.json();
}

export async function deleteIssue(id) {
  const res = await fetch(`${BASE_URL}/issues/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete issue');
  return res.json();
}
