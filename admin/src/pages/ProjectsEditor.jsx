import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../api/client';

export default function ProjectsEditor() {
  const { setSaveStatus } = useOutletContext();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getProjects();
        setProjects(data);
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, []);

  const handleUpdate = (index, field, value) => {
    setSaveStatus('unsaved');
    const updated = [...projects];
    updated[index][field] = value;
    setProjects(updated);
  };

  const addTag = (index, tag) => {
    if (!tag.trim()) return;
    setSaveStatus('unsaved');
    const updated = [...projects];
    updated[index].tech = [...(updated[index].tech || []), tag.trim()];
    setProjects(updated);
  };

  const removeTag = (index, tag) => {
    setSaveStatus('unsaved');
    const updated = [...projects];
    updated[index].tech = updated[index].tech.filter(t => t !== tag);
    setProjects(updated);
  };

  const toggleFeatured = async (index) => {
    const updated = [...projects];
    updated[index].featured = !updated[index].featured;
    setProjects(updated);
    setSaveStatus('saving');
    try {
      await api.updateProjects(updated);
      setSaveStatus('saved');
    } catch (e) {
      setSaveStatus('error');
    }
  };

  const addProject = () => {
    setSaveStatus('unsaved');
    const id = 'new-project-' + Date.now();
    setProjects([
      { id, title: '', description: '', tech: [], github: '', live: '', featured: false },
      ...projects
    ]);
  };

  const removeProject = async (index) => {
    if (window.confirm('Delete this project? This cannot be undone.')) {
      const updated = projects.filter((_, i) => i !== index);
      setProjects(updated);
      setSaveStatus('saving');
      try {
        await api.updateProjects(updated);
        setSaveStatus('saved');
      } catch (e) {
        setSaveStatus('error');
        // Revert on failure
        setProjects(projects);
      }
    }
  };

  const handleSave = async () => {
    setSaveStatus('saving');
    try {
      await api.updateProjects(projects);
      setSaveStatus('saved');
    } catch (e) {
      setSaveStatus('error');
    }
  };

  return (
    <div className="projects-editor">
      <div className="section-header">
        <h3 className="section-title">Portfolio Gallery</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn" onClick={addProject}>New Project</button>
          <button className="btn btn-primary" onClick={handleSave}>Save Gallery</button>
        </div>
      </div>

      {projects.map((p, i) => (
        <div className="cms-card" key={p.id}>
          <div className="cms-card-title">
            {p.title || 'Untitled Project'}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className={`btn btn-sm ${p.featured ? 'btn-primary' : ''}`} onClick={() => toggleFeatured(i)}>
                {p.featured ? 'Featured ✓' : 'Feature'}
              </button>
              <button className="btn btn-danger btn-sm" onClick={() => removeProject(i)}>Delete</button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Title</label>
            <input type="text" className="form-input" value={p.title} onChange={e => handleUpdate(i, 'title', e.target.value)} />
          </div>

          <div className="form-group">
             <label className="form-label">Description (Brief)</label>
             <textarea className="form-input" value={p.description} onChange={e => handleUpdate(i, 'description', e.target.value)}></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">GitHub URL</label>
              <input type="text" className="form-input" value={p.github} onChange={e => handleUpdate(i, 'github', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Live Site URL</label>
              <input type="text" className="form-input" value={p.live} onChange={e => handleUpdate(i, 'live', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tech Stack</label>
            <div className="tags-container" style={{ background: 'var(--bg-2)' }}>
              {p.tech.map(t => (
                <span key={t} className="tag-chip">
                  {t}
                  <button onClick={() => removeTag(i, t)}>×</button>
                </span>
              ))}
              <input
                type="text"
                className="tags-input"
                placeholder="Add tech..."
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag(i, e.target.value);
                    e.target.value = '';
                  }
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
