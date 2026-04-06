import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSiteData, API_BASE } from '../context/SiteContext';
import { formatDate } from '../utils/markdown';

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

export default function Home() {
  const { profile, projects, loading } = useSiteData();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/articles`)
      .then(r => r.json())
      .then(data => setArticles(Array.isArray(data) ? data.slice(0, 3) : []))
      .catch(() => {});
  }, []);

  if (loading || !profile) return null;

  const featured = projects.filter(p => p.featured).slice(0, 3);

  return (
    <main className="page">
      <div className="container">
        {/* Hero */}
        <motion.section className="home-hero" variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp}>
            <div className="status-dot" style={{ marginBottom: '20px' }}>
              <span className="dot" />Available for work
            </div>
          </motion.div>
          <motion.h1 variants={fadeUp}>{profile.name}</motion.h1>
          <motion.p className="subtitle" variants={fadeUp}>{profile.tagline}</motion.p>
          <motion.div className="hero-ctas" variants={fadeUp}>
            <Link to="/projects" className="btn btn-primary">View Projects</Link>
            <Link to="/writing" className="btn">Read Writing</Link>
            <a href={`mailto:${profile.email}`} className="btn">Contact</a>
          </motion.div>
        </motion.section>

        {/* Featured Projects */}
        <motion.section className="home-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}>
          <div className="home-section-header">
            <span className="section-label">Projects</span>
            <Link to="/projects">All projects →</Link>
          </div>
          {featured.map(p => (
            <div className="project-card" key={p.id}>
              <div className="project-card-header"><h3>{p.title}</h3></div>
              <p>{p.description}</p>
              <div className="tags">
                {(p.tech || []).map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
              <div className="project-links">
                {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  GitHub
                </a>}
                {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-link">↗ Live</a>}
              </div>
            </div>
          ))}
        </motion.section>

        {/* Recent Writing */}
        <motion.section className="home-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
          <div className="home-section-header">
            <span className="section-label">Writing</span>
            <Link to="/writing">All posts →</Link>
          </div>
          {articles.map(a => (
            <Link to={`/writing/${a.slug}`} key={a.slug} style={{ display: 'block', textDecoration: 'none' }}>
              <div className="article-item">
                <span className="article-item-title">{a.title}</span>
                <span className="article-item-meta">{formatDate(a.date)}</span>
              </div>
            </Link>
          ))}
        </motion.section>
      </div>
    </main>
  );
}
