import { Outlet, NavLink, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Layout() {
  const [saveStatus, setSaveStatus] = useState('saved'); // saved, saving, error
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.includes('profile')) return 'Profile Settings';
    if (path.includes('experience')) return 'Work Experience';
    if (path.includes('skills')) return 'Skills & Expertise';
    if (path.includes('projects')) return 'Projects Gallery';
    if (path.includes('articles')) return 'Writing & Content';
    return 'CMS Admin';
  };

  return (
    <div className="cms-layout">
      <aside className={`sidebar ${mobileNavOpen ? 'show' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-title">Personal CMS</div>
          <div className="sidebar-logo-sub">Ripesh Ghimire</div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-section-label">General</p>
          <NavLink to="/" end className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            Dashboard
          </NavLink>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-section-label">Identity</p>
          <NavLink to="/profile" className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            Profile
          </NavLink>
          <NavLink to="/experience" className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
            Experience
          </NavLink>
          <NavLink to="/skills" className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            Skills
          </NavLink>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-section-label">Work</p>
          <NavLink to="/projects" className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            Projects
          </NavLink>
          <NavLink to="/articles" className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            Articles
          </NavLink>
        </div>

        <div className="sidebar-footer">
          <a href="http://localhost:5173" target="_blank" rel="noreferrer" className="site-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            View Live Site
          </a>
        </div>
      </aside>

      <main className="cms-main">
        <header className="cms-topbar">
          <div style={{ display: 'flex', alignItems: center }}>
            <button className="mobile-menu-btn" onClick={() => setMobileNavOpen(!mobileNavOpen)}>
               {mobileNavOpen ? (
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
               ) : (
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
               )}
            </button>
            <h2 className="cms-topbar-title">{getPageTitle()}</h2>
          </div>
          <div className="save-status">
            <span className={`save-dot ${saveStatus}`}></span>
            {saveStatus === 'saved' ? 'All changes saved' : 
             saveStatus === 'saving' ? 'Saving...' : 
             saveStatus === 'unsaved' ? 'Unsaved changes' : 'Sync error'}
          </div>
        </header>

        <section className="cms-content">
          <Outlet context={{ setSaveStatus }} />
        </section>
      </main>
    </div>
  );
}
