import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { API_BASE } from '../context/SiteContext';
import { formatDate } from '../utils/markdown';

export default function Writing() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/articles`)
      .then(r => r.json())
      .then(data => { setArticles(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return null;

  return (
    <main className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 style={{ marginBottom: '8px' }}>Writing</h1>
          <p style={{ marginBottom: '40px' }}>Thoughts on ML engineering, Python infrastructure, and building production AI systems.</p>
          <div className="writing-list">
            {articles.length === 0 && <p style={{ color: 'var(--fg-muted)' }}>No articles yet. Check back soon!</p>}
            {articles.map(a => (
              <Link to={`/writing/${a.slug}`} key={a.slug} style={{ textDecoration: 'none' }}>
                <article className="writing-card">
                  <p className="writing-card-title">{a.title}</p>
                  <p className="writing-card-excerpt">{a.excerpt}</p>
                  <div className="writing-card-meta">
                    <span>{formatDate(a.date)}</span>
                    <span>{a.readingTime}</span>
                    {(Array.isArray(a.tags) ? a.tags : []).map(tag => <span key={tag}>#{tag}</span>)}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
