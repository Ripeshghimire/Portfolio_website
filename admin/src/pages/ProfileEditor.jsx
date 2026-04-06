import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../api/client';

export default function ProfileEditor() {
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [p, c] = name.split('.'); // Handle nested social objects
      setProfile(prev => ({
        ...prev,
        [p]: { ...prev[p], [c]: value }
      }));
    } else {
      setProfile(prev => ({ ...prev, [name]: value }));
    }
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
    <div className="profile-editor">
      <form onSubmit={handleSave}>
        <div className="cms-card">
          <div className="cms-card-title">Basic Information</div>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" name="name" className="form-input" value={profile.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Professional Title</label>
            <input type="text" name="title" className="form-input" value={profile.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Tagline</label>
            <input type="text" name="tagline" className="form-input" value={profile.tagline} onChange={handleChange} placeholder="One liner about you" required />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input type="text" name="location" className="form-input" value={profile.location} onChange={handleChange} required />
          </div>
        </div>

        <div className="cms-card">
          <div className="cms-card-title">Professional Bio</div>
          <div className="form-group">
            <label className="form-label">Short Bio</label>
            <textarea name="bio" className="form-input" value={profile.bio} onChange={handleChange} style={{ minHeight: '120px' }} required></textarea>
          </div>
        </div>

        <div className="cms-card">
          <div className="cms-card-title">Contact & Social</div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" className="form-input" value={profile.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input type="text" name="phone" className="form-input" value={profile.phone} onChange={handleChange} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">GitHub URL</label>
              <input type="text" name="social.github" className="form-input" value={profile.social?.github} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn URL</label>
              <input type="text" name="social.linkedin" className="form-input" value={profile.social?.linkedin} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="section-header">
           <div />
           <button type="submit" className="btn btn-primary">Save Profile</button>
        </div>
      </form>
    </div>
  );
}
