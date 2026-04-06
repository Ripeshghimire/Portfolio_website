const BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:3001/api'
  : '/api';

async function req(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}`);
  return res.json();
}

export const api = {
  // Profile
  getProfile: () => req('GET', '/profile'),
  updateProfile: (data) => req('PUT', '/profile', data),

  // Projects
  getProjects: () => req('GET', '/projects'),
  updateProjects: (data) => req('PUT', '/projects', data),

  // Articles
  getArticles: () => req('GET', '/articles'),
  getArticle: (slug) => req('GET', `/articles/${slug}`),
  createArticle: (data) => req('POST', '/articles', data),
  updateArticle: (slug, data) => req('PUT', `/articles/${slug}`, data),
  deleteArticle: (slug) => req('DELETE', `/articles/${slug}`),
};
