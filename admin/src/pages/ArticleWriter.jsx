import { useState, useEffect } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { api } from '../api/client';

export default function ArticleWriter() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setSaveStatus } = useOutletContext();
  const isEditing = !!slug;

  const [article, setArticle] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    excerpt: '',
    tags: [],
    content: '',
    newSlug: ''
  });

  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (isEditing) {
      loadArticle();
    }
  }, [slug]);

  async function loadArticle() {
    try {
      const data = await api.getArticle(slug);
      setArticle({ ...data, newSlug: slug });
    } catch (e) {
      console.error(e);
      navigate('/articles');
    }
  }

  const handleSave = async () => {
    setSaveStatus('saving');
    try {
      if (isEditing) {
        const res = await api.updateArticle(slug, article);
        if (res.slug && res.slug !== slug) navigate(`/articles/${res.slug}`, { replace: true });
      } else {
        const res = await api.createArticle(article);
        navigate(`/articles/${res.slug}`, { replace: true });
      }
      setSaveStatus('saved');
    } catch (e) {
      setSaveStatus('error');
    }
  };

  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!article.tags.includes(tagInput.trim())) {
        setArticle({ ...article, tags: [...article.tags, tagInput.trim()] });
      }
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setArticle({ ...article, tags: article.tags.filter(t => t !== tag) });
  };

  return (
    <div className="article-writer">
      <div className="cms-topbar" style={{ position: 'static', borderBottom: 0, paddingLeft: 0, paddingRight: 0, background: 'transparent' }}>
        <h3 className="section-title">{isEditing ? 'Editing Article' : 'New Article'}</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn" onClick={() => navigate('/articles')}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>Save Article</button>
        </div>
      </div>

      <div className="cms-card">
        <div className="form-group">
          <label className="form-label">Article Title</label>
          <input type="text" className="form-input" value={article.title} onChange={e => setArticle({ ...article, title: e.target.value })} placeholder="Your article title" />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Publication Date</label>
            <input type="date" className="form-input" value={article.date} onChange={e => setArticle({ ...article, date: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">URL Slug (Optional)</label>
            <input type="text" className="form-input" value={article.newSlug} onChange={e => setArticle({ ...article, newSlug: e.target.value })} placeholder="custom-slug" />
          </div>
        </div>

        <div className="form-group">
           <label className="form-label">Tags</label>
           <div className="tags-container">
             {article.tags.map(tag => (
               <span key={tag} className="tag-chip">
                 {tag}
                 <button onClick={() => removeTag(tag)}>×</button>
               </span>
             ))}
             <input
               type="text"
               className="tags-input"
               placeholder="Add tag and press Enter"
               value={tagInput}
               onChange={e => setTagInput(e.target.value)}
               onKeyDown={addTag}
             />
           </div>
        </div>

        <div className="form-group">
          <label className="form-label">Excerpt / Summary</label>
          <textarea className="form-input" value={article.excerpt} onChange={e => setArticle({ ...article, excerpt: e.target.value })} placeholder="Brief hook to engage readers"></textarea>
        </div>
      </div>

      <div className="article-editor">
        <div className="editor-pane">
          <div className="editor-pane-label">Markdown Content</div>
          <textarea
            className="editor-textarea"
            value={article.content}
            onChange={e => setArticle({ ...article, content: e.target.value })}
            placeholder="Write your article here..."
          ></textarea>
        </div>
        <div className="editor-pane">
          <div className="editor-pane-label">Live Preview</div>
          <div className="editor-preview">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
