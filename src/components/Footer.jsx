import { useSiteData } from '../context/SiteContext';

export default function Footer() {
  const { profile } = useSiteData();
  if (!profile) return null;

  return (
    <footer className="footer">
      <div className="container">
        <span className="footer-left">© {new Date().getFullYear()} {profile.name}</span>
        <div className="footer-links">
          <a href={profile.social?.github} target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          <a href={profile.social?.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="footer-link">Email</a>
        </div>
      </div>
    </footer>
  );
}
