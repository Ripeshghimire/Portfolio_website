import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../api/client';

export default function SkillsEditor() {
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

  const addTag = (group, tag) => {
    if (!tag.trim()) return;
    const updatedSkills = { ...profile.skills };
    updatedSkills[group] = [...(updatedSkills[group] || []), tag.trim()];
    setProfile({ ...profile, skills: updatedSkills });
  };

  const removeTag = (group, tag) => {
    const updatedSkills = { ...profile.skills };
    updatedSkills[group] = updatedSkills[group].filter(t => t !== tag);
    setProfile({ ...profile, skills: updatedSkills });
  };

  const handleSave = async () => {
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
    <div className="skills-editor">
      <div className="section-header">
        <h3 className="section-title">Technical Expertise</h3>
        <button className="btn btn-primary" onClick={handleSave}>Save Skills</button>
      </div>

      {Object.entries(profile.skills || {}).map(([group, items]) => (
        <div className="cms-card" key={group}>
          <div className="cms-card-title">{group}</div>
          <div className="skill-chips-edit">
            {items.map(s => (
              <span key={s} className="skill-chip">
                {s}
                <button onClick={() => removeTag(group, s)}>×</button>
              </span>
            ))}
            <input
              type="text"
              className="form-input"
              style={{ width: 'auto', flex: 1, padding: '4px 8px', fontSize: '0.8rem' }}
              placeholder="+ Add skill"
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTag(group, e.target.value);
                  e.target.value = '';
                }
              }}
            />
          </div>
        </div>
      ))}

      <div className="info-bar">
        Press <code>Enter</code> to add a new skill to a group. Groups can be reorganized in <code>profile.json</code>.
      </div>
    </div>
  );
}
