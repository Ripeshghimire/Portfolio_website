import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// ── Helpers ──────────────────────────────────────────────
function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function readingTime(content) {
  return Math.max(1, Math.ceil((content || '').trim().split(/\s+/).length / 200)) + ' min read';
}

// ── Profile ──────────────────────────────────────────────
app.get('/api/profile', async (req, res) => {
  try {
    const { data, error } = await supabase.from('profile').select('data').eq('id', 1).single();
    if (error || !data) return res.status(404).json({ error: 'Profile not found' });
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
    if (error) throw new Error(error.message);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/projects', async (req, res) => {
  try {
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
    const { data, error } = await supabase.from('articles').select('*').order('date', { ascending: false });
    if (error) throw new Error(error.message);
    res.json(data.map(a => ({ ...a, readingTime: readingTime(a.content) })));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/articles/:slug', async (req, res) => {
  try {
    const { data, error } = await supabase.from('articles').select('*').eq('slug', req.params.slug).single();
    if (error || !data) return res.status(404).json({ error: 'Article not found' });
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

export default app;
