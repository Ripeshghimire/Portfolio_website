import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { API_BASE } from '../context/SiteContext';
import { formatDate } from '../utils/markdown';

function readingTime(content) {
  return Math.max(1, Math.ceil((content || '').trim().split(/\s+/).length / 200)) + ' min read';
}

export default function Article() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/articles/${slug}`)
      .then(r => { if (!r.ok) throw new Error('not found'); return r.json(); })
      .then(setArticle)
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) return <Navigate to="/writing" replace />;
  if (!article) return null;

  return (
    <main className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/writing" className="article-back">← Back to Writing</Link>
          <header className="article-header">
            <h1>{article.title}</h1>
            <div className="article-header-meta">
              <span>{formatDate(article.date)}</span>
              <span>{readingTime(article.content)}</span>
              {(Array.isArray(article.tags) ? article.tags : []).map(t => <span key={t}>#{t}</span>)}
            </div>
          </header>
          <div className="article-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content || ''}</ReactMarkdown>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
