import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

export default function ArticlesEditor() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    loadArticles();
  }, []);

  async function loadArticles() {
    try {
      const data = await api.getArticles();
      setArticles(data);
    } catch (e) {
      console.error(e);
    }
  }

  const handleDelete = async (slug) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await api.deleteArticle(slug);
        loadArticles();
      } catch (e) {
        alert('Failed to delete');
      }
    }
  };

  return (
    <div className="articles-editor">
      <div className="section-header">
        <h3 className="section-title">Your Content</h3>
        <Link to="/articles/new" className="btn btn-primary">
          Write New
        </Link>
      </div>

      <div className="cms-card">
        {articles.length === 0 ? (
          <div className="empty-state">No articles found. Write your first one!</div>
        ) : (
          <div className="article-list">
            {articles.map(a => (
              <div className="article-list-item" key={a.slug}>
                <div className="article-list-content">
                  <div className="article-list-title">{a.title}</div>
                  <div className="article-list-meta">
                    {a.date} · {a.readingTime}
                  </div>
                </div>
                <div className="article-list-actions">
                  <Link to={`/articles/${a.slug}`} className="btn btn-ghost btn-sm">Edit</Link>
                  <button onClick={() => handleDelete(a.slug)} className="btn btn-danger btn-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="info-bar">
        Articles are stored as markdown files in <code>src/content/articles/</code>. Editing them here updates those files directly.
      </div>
    </div>
  );
}
