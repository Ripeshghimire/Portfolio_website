import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteData } from '../context/SiteContext';

export default function Projects() {
  const { projects, loading } = useSiteData();
  const [filter, setFilter] = useState('All');

  const allTech = useMemo(() => ['All', ...Array.from(new Set(projects.flatMap(p => p.tech || [])))], [projects]);
  const filtered = filter === 'All' ? projects : projects.filter(p => (p.tech || []).includes(filter));

  if (loading) return null;

  return (
    <main className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 style={{ marginBottom: '8px' }}>Projects</h1>
          <p style={{ marginBottom: '32px' }}>A collection of ML systems, chatbots, and infrastructure tools I've built.</p>
          <div className="filter-tabs">
            {allTech.map(t => (
              <button key={t} className={`filter-tab${filter === t ? ' active' : ''}`} onClick={() => setFilter(t)}>{t}</button>
            ))}
          </div>
          <div className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map(p => (
                <motion.div key={p.id} className="project-card" layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.2 }}>
                  <div className="project-card-header">
                    <h3>{p.title}</h3>
                    {p.featured && <span className="tag">Featured</span>}
                  </div>
                  <p>{p.description}</p>
                  <div className="tags" style={{ marginBottom: 0 }}>
                    {(p.tech || []).map(t => <span className="tag" key={t}>{t}</span>)}
                  </div>
                  <div className="project-links">
                    {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                      GitHub
                    </a>}
                    {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-link">↗ Live</a>}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
