import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ProfileEditor from './pages/ProfileEditor';
import ExperienceEditor from './pages/ExperienceEditor';
import SkillsEditor from './pages/SkillsEditor';
import ProjectsEditor from './pages/ProjectsEditor';
import ArticlesEditor from './pages/ArticlesEditor';
import ArticleWriter from './pages/ArticleWriter';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<ProfileEditor />} />
          <Route path="experience" element={<ExperienceEditor />} />
          <Route path="skills" element={<SkillsEditor />} />
          <Route path="projects" element={<ProjectsEditor />} />
          <Route path="articles" element={<ArticlesEditor />} />
          <Route path="articles/new" element={<ArticleWriter />} />
          <Route path="articles/:slug" element={<ArticleWriter />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
