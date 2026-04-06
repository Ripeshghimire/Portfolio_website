import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Fallback local paths (for seeding)
const PROFILE_PATH = path.join(__dirname, 'src/data/profile.json');
const PROJECTS_PATH = path.join(__dirname, 'src/data/projects.json');
const ARTICLES_DIR = path.join(__dirname, 'src/content/articles');

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// ── Helpers ──────────────────────────────────────────────
function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function parseArticleFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };
  const yamlBlock = match[1];
  const content = match[2];
  const data = {};
  yamlBlock.split('\n').forEach(line => {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) return;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map(v => v.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    }
    data[key] = value;
  });
  return { data, content: content.trim() };
}

function readingTime(content) {
  return Math.max(1, Math.ceil((content || '').trim().split(/\s+/).length / 200)) + ' min read';
}

// ── Profile ──────────────────────────────────────────────
app.get('/api/profile', async (req, res) => {
  try {
    const { data, error } = await supabase.from('profile').select('data').eq('id', 1).single();
    if (error || !data) {
      // Fallback to local file
      const local = JSON.parse(fs.readFileSync(PROFILE_PATH, 'utf-8'));
      return res.json(local);
    }
    res.json(data.data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/profile', async (req, res) => {
  try {
    const { data: existing } = await supabase.from('profile').select('data').eq('id', 1).single();
    const updated = { ...(existing?.data || {}), ...req.body };
    const { error } = await supabase.from('profile').upsert({ id: 1, data: updated });
    if (error) throw new Error(error.message);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── Projects ──────────────────────────────────────────────
app.get('/api/projects', async (req, res) => {
  try {
    const { data, error } = await supabase.from('projects').select('*').order('sort_order');
    if (error || !data?.length) {
      const local = JSON.parse(fs.readFileSync(PROJECTS_PATH, 'utf-8'));
      return res.json(local);
    }
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/projects', async (req, res) => {
  try {
    // Clear and re-insert all projects
    await supabase.from('projects').delete().neq('id', '__none__');
    const toInsert = req.body.map((p, i) => ({ ...p, sort_order: i, live: p.live || null }));
    const { error } = await supabase.from('projects').insert(toInsert);
    if (error) throw new Error(error.message);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── Articles ──────────────────────────────────────────────
app.get('/api/articles', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('slug,title,date,excerpt,tags,content,created_at')
      .order('date', { ascending: false });

    if (error || !data?.length) {
      // Fallback to local .md files
      if (!fs.existsSync(ARTICLES_DIR)) return res.json([]);
      const files = fs.readdirSync(ARTICLES_DIR).filter(f => f.endsWith('.md'));
      const articles = files.map(file => {
        const slug = file.replace('.md', '');
        const { data: fm, content } = parseArticleFile(path.join(ARTICLES_DIR, file));
        return { slug, ...fm, readingTime: readingTime(content) };
      }).sort((a, b) => new Date(b.date) - new Date(a.date));
      return res.json(articles);
    }

    res.json(data.map(a => ({ ...a, readingTime: readingTime(a.content) })));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/articles/:slug', async (req, res) => {
  try {
    const { data, error } = await supabase.from('articles').select('*').eq('slug', req.params.slug).single();
    if (error || !data) {
      // Fallback to local file
      const filePath = path.join(ARTICLES_DIR, `${req.params.slug}.md`);
      if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Not found' });
      const { data: fm, content } = parseArticleFile(filePath);
      return res.json({ slug: req.params.slug, ...fm, content });
    }
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/articles', async (req, res) => {
  try {
    const { title, date, excerpt, tags, content } = req.body;
    const slug = req.body.slug || slugify(title);
    const { error } = await supabase.from('articles').insert({ slug, title, date: date || new Date().toISOString().split('T')[0], excerpt, tags: tags || [], content: content || '' });
    if (error) throw new Error(error.message);
    res.json({ ok: true, slug });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/articles/:slug', async (req, res) => {
  try {
    const { title, date, excerpt, tags, content, newSlug } = req.body;
    const finalSlug = newSlug?.trim() || req.params.slug;
    if (finalSlug !== req.params.slug) {
      await supabase.from('articles').delete().eq('slug', req.params.slug);
      const { error } = await supabase.from('articles').insert({ slug: finalSlug, title, date, excerpt, tags: tags || [], content: content || '' });
      if (error) throw new Error(error.message);
    } else {
      const { error } = await supabase.from('articles').update({ title, date, excerpt, tags: tags || [], content: content || '', updated_at: new Date().toISOString() }).eq('slug', req.params.slug);
      if (error) throw new Error(error.message);
    }
    res.json({ ok: true, slug: finalSlug });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/articles/:slug', async (req, res) => {
  try {
    const { error } = await supabase.from('articles').delete().eq('slug', req.params.slug);
    if (error) throw new Error(error.message);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── Seed endpoint (run once to push local data → Supabase) ──
app.post('/api/seed', async (req, res) => {
  try {
    const profile = JSON.parse(fs.readFileSync(PROFILE_PATH, 'utf-8'));
    const projects = JSON.parse(fs.readFileSync(PROJECTS_PATH, 'utf-8'));

    await supabase.from('profile').upsert({ id: 1, data: profile });
    await supabase.from('projects').delete().neq('id', '__none__');
    await supabase.from('projects').insert(projects.map((p, i) => ({ ...p, sort_order: i, live: p.live || null })));

    // Seed articles from .md files
    if (fs.existsSync(ARTICLES_DIR)) {
      const files = fs.readdirSync(ARTICLES_DIR).filter(f => f.endsWith('.md'));
      for (const file of files) {
        const slug = file.replace('.md', '');
        const { data: fm, content } = parseArticleFile(path.join(ARTICLES_DIR, file));
        await supabase.from('articles').upsert({ slug, title: fm.title || slug, date: fm.date || new Date().toISOString().split('T')[0], excerpt: fm.excerpt || '', tags: Array.isArray(fm.tags) ? fm.tags : [], content });
      }
    }

    res.json({ ok: true, message: 'Data seeded to Supabase!' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n  ✓ CMS API     → http://localhost:${PORT}`);
  console.log(`  ✓ Personal    → http://localhost:5173`);
  console.log(`  ✓ Admin CMS   → http://localhost:5174`);
  console.log(`  ✓ Database    → Supabase (${process.env.SUPABASE_URL})\n`);
});
