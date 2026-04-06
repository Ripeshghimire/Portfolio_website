import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../api/client';

export default function ExperienceEditor() {
  const { setSaveStatus } = useOutletContext();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getProfile();
        setProfile(data);
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, []);

  const handleJobChange = (index, field, value) => {
    const updatedExp = [...profile.experience];
    updatedExp[index][field] = value;
    setProfile({ ...profile, experience: updatedExp });
  };

  const handleBulletChange = (jobIndex, bulletIndex, value) => {
    const updatedExp = [...profile.experience];
    updatedExp[jobIndex].bullets[bulletIndex] = value;
    setProfile({ ...profile, experience: updatedExp });
  };

  const addJob = () => {
    setProfile({
      ...profile,
      experience: [
        { role: '', company: '', period: '', location: '', bullets: [''] },
        ...(profile.experience || [])
      ]
    });
  };

  const removeJob = (index) => {
    const updatedExp = profile.experience.filter((_, i) => i !== index);
    setProfile({ ...profile, experience: updatedExp });
  };

  const addBullet = (jobIndex) => {
    const updatedExp = [...profile.experience];
    updatedExp[jobIndex].bullets.push('');
    setProfile({ ...profile, experience: updatedExp });
  };

  const removeBullet = (jobIndex, bulletIndex) => {
    const updatedExp = [...profile.experience];
    updatedExp[jobIndex].bullets = updatedExp[jobIndex].bullets.filter((_, i) => i !== bulletIndex);
    setProfile({ ...profile, experience: updatedExp });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveStatus('saving');
    try {
      await api.updateProfile(profile);
      setSaveStatus('saved');
    } catch (e) {
      setSaveStatus('error');
    }
  };

  if (!profile) return null;

  return (
    <div className="experience-editor">
      <div className="section-header">
        <h3 className="section-title">Career History</h3>
        <button className="btn btn-primary" onClick={addJob}>Add New Role</button>
      </div>

      <form onSubmit={handleSave}>
        {profile.experience?.map((job, i) => (
          <div className="cms-card" key={i}>
            <div className="cms-card-title">
              #{profile.experience.length - i} {job.role || 'New Role'}
              <button type="button" onClick={() => removeJob(i)} className="btn btn-danger btn-sm">Remove</button>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Job Title</label>
                <input type="text" className="form-input" value={job.role} onChange={e => handleJobChange(i, 'role', e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input type="text" className="form-input" value={job.company} onChange={e => handleJobChange(i, 'company', e.target.value)} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Period (e.g., 2024 - Present)</label>
                <input type="text" className="form-input" value={job.period} onChange={e => handleJobChange(i, 'period', e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Office Location</label>
                <input type="text" className="form-input" value={job.location} onChange={e => handleJobChange(i, 'location', e.target.value)} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Key Responsibilities (Bullets)</label>
              {job.bullets.map((b, j) => (
                <div className="bullet-item" key={j}>
                  <textarea className="form-input" value={b} onChange={e => handleBulletChange(i, j, e.target.value)}></textarea>
                  <button type="button" onClick={() => removeBullet(i, j)} className="btn btn-danger btn-sm" disabled={job.bullets.length === 1}>×</button>
                </div>
              ))}
              <button type="button" className="add-bullet-btn" onClick={() => addBullet(i)}>+ Add responsibility</button>
            </div>
          </div>
        ))}

        <div className="section-header">
           <div />
           <button type="submit" className="btn btn-primary">Save All Changes</button>
        </div>
      </form>
    </div>
  );
}
