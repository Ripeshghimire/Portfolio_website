import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

export default function Dashboard() {
  const [stats, setStats] = useState({
    articles: 0,
    projects: 0,
    experience: 0,
    skills: 0
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const [articles, projects, profile] = await Promise.all([
          api.getArticles(),
          api.getProjects(),
          api.getProfile()
        ]);

        setStats({
          articles: articles.length,
          projects: projects.length,
          experience: profile.experience?.length || 0,
          skills: Object.values(profile.skills || {}).flat().length
        });
      } catch (e) {
        console.error('Failed to load dashboard stats', e);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="dashboard">
      <header className="home-hero">
        <h1>Welcome Back</h1>
        <p className="subtitle">Update your professional presence. Manage your portfolio and articles instantly.</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.articles}</div>
          <div className="stat-label">Articles Published</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.projects}</div>
          <div className="stat-label">Projects Showcased</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.experience}</div>
          <div className="stat-label">Career Milestones</div>
        </div>
      </div>

      <div className="section-header">
        <h3 className="section-title">Quick Actions</h3>
      </div>

      <div className="hero-ctas">
        <Link to="/articles/new" className="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"></path></svg>
          Write New Article
        </Link>
        <Link to="/projects" className="btn">
          Manage Projects
        </Link>
        <Link to="/profile" className="btn">
          Edit Bio & Info
        </Link>
      </div>

      <div className="divider"></div>

      <div className="info-bar">
        Your personal website is currently being served on port <strong>5173</strong>. Changes made here will be reflected immediately there.
      </div>
    </div>
  );
}
