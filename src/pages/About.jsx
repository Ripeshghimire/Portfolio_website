import { motion } from 'framer-motion';
import { useSiteData } from '../context/SiteContext';

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

export default function About() {
  const { profile, loading } = useSiteData();
  if (loading || !profile) return null;
  const { name, title, location, bio, email, social, experience, education, skills, certifications } = profile;

  return (
    <main className="page">
      <div className="container">
        <motion.div variants={stagger} initial="hidden" animate="show">

          <motion.section className="about-intro" variants={fadeUp}>
            <h1>{name}</h1>
            <p style={{ marginTop: '8px', marginBottom: '6px' }}>
              <span style={{ color: 'var(--fg)', fontWeight: 500 }}>{title}</span>{' · '}<span>{location}</span>
            </p>
            <p style={{ marginTop: '16px' }}>{bio}</p>
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={`mailto:${email}`} className="btn">{email}</a>
              <a href={social?.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub</a>
              <a href={social?.linkedin} target="_blank" rel="noopener noreferrer" className="btn">LinkedIn</a>
            </div>
          </motion.section>

          <hr className="divider" />

          <motion.section variants={fadeUp} style={{ marginBottom: '48px' }}>
            <p className="section-label">Experience</p>
            <div className="timeline">
              {(experience || []).map((job, i) => (
                <div className="timeline-item" key={i}>
                  <div className="timeline-header">
                    <span className="timeline-role">{job.role}</span>
                    <span className="timeline-period">{job.period}</span>
                  </div>
                  <p className="timeline-company">{job.company} · {job.location}</p>
                  <ul className="timeline-bullets">
                    {(job.bullets || []).map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </motion.section>

          <hr className="divider" />

          <motion.section variants={fadeUp} style={{ marginBottom: '48px' }}>
            <p className="section-label">Skills</p>
            <div className="skills-grid">
              {Object.entries(skills || {}).map(([group, items]) => (
                <div key={group}>
                  <p className="skill-group-title">{group}</p>
                  <div className="skill-chips">
                    {(items || []).map(s => <span className="tag" key={s}>{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <hr className="divider" />

          <motion.section variants={fadeUp} style={{ marginBottom: '48px' }}>
            <p className="section-label">Education</p>
            {(education || []).map((e, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-header">
                  <span className="timeline-role">{e.degree}</span>
                  <span className="timeline-period">{e.period}</span>
                </div>
                <p className="timeline-company">{e.institution}</p>
              </div>
            ))}
          </motion.section>

          <hr className="divider" />

          <motion.section variants={fadeUp}>
            <p className="section-label">Training & Certifications</p>
            {(certifications || []).map((c, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-header">
                  <span className="timeline-role">{c.name}</span>
                  <span className="timeline-period">{c.year}</span>
                </div>
                <p className="timeline-company">{c.issuer}</p>
                <p style={{ fontSize: '0.85rem', marginTop: '6px' }}>{c.description}</p>
              </div>
            ))}
          </motion.section>

        </motion.div>
      </div>
    </main>
  );
}
