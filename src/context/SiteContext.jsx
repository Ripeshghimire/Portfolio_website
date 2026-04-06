import { createContext, useContext, useState, useEffect } from 'react';

const SiteContext = createContext(null);

const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
  ? 'http://localhost:3001/api' 
  : '/api';

export function SiteProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/profile`).then(r => r.json()).catch(() => null),
      fetch(`${API}/projects`).then(r => r.json()).catch(() => []),
    ]).then(([p, proj]) => {
      setProfile(p);
      setProjects(Array.isArray(proj) ? proj : []);
      setLoading(false);
    });
  }, []);

  return (
    <SiteContext.Provider value={{ profile, projects, loading }}>
      {children}
    </SiteContext.Provider>
  );
}

export const useSiteData = () => useContext(SiteContext);
export const API_BASE = API;
