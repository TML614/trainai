import express from 'express';
import cors from 'cors';
import { query } from './db.js';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
const PORT = 3001;

app.use(cors({ origin: true }));
app.use(express.json());

let _anthropic: Anthropic | null = null;
function getAnthropic(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!_anthropic) _anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  return _anthropic;
}

// ─── AUTH ────────────────────────────────────────────────────────────────────

app.post('/api/auth/signup', async (req, res) => {
  const { email, name, company, role = 'company_admin' } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  try {
    const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.json({ success: true, user: existing.rows[0], existed: true });
    }
    const result = await query(
      'INSERT INTO users (email, name, company, role) VALUES ($1, $2, $3, $4) RETURNING *',
      [email, name || email.split('@')[0], company || '', role]
    );
    res.json({ success: true, user: result.rows[0] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  try {
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, user: result.rows[0] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── PROGRESS ────────────────────────────────────────────────────────────────

app.get('/api/progress/:email', async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM video_progress WHERE user_email = $1 ORDER BY updated_at DESC',
      [req.params.email]
    );
    res.json({ progress: result.rows });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/progress', async (req, res) => {
  const { userEmail, videoId, progressPct, completed } = req.body;
  if (!userEmail || !videoId) return res.status(400).json({ error: 'Missing fields' });
  try {
    const result = await query(
      `INSERT INTO video_progress (user_email, video_id, progress_pct, completed, completed_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       ON CONFLICT (user_email, video_id) DO UPDATE
       SET progress_pct = EXCLUDED.progress_pct,
           completed = EXCLUDED.completed,
           completed_at = CASE WHEN EXCLUDED.completed THEN NOW() ELSE video_progress.completed_at END,
           updated_at = NOW()
       RETURNING *`,
      [userEmail, videoId, progressPct || 0, completed || false, completed ? new Date() : null]
    );
    res.json({ success: true, record: result.rows[0] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── QUIZ SCORES ─────────────────────────────────────────────────────────────

app.post('/api/quiz', async (req, res) => {
  const { userEmail, videoId, score, total, passed } = req.body;
  if (!userEmail || !videoId) return res.status(400).json({ error: 'Missing fields' });
  try {
    const result = await query(
      'INSERT INTO quiz_scores (user_email, video_id, score, total, passed) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [userEmail, videoId, score, total, passed]
    );
    res.json({ success: true, record: result.rows[0] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── CERTIFICATES ────────────────────────────────────────────────────────────

app.get('/api/certificates/:email', async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM certificates WHERE user_email = $1 ORDER BY issued_at DESC',
      [req.params.email]
    );
    res.json({ certificates: result.rows });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/certificates', async (req, res) => {
  const { userEmail, userName, company, videoId, videoTitle } = req.body;
  if (!userEmail || !videoId) return res.status(400).json({ error: 'Missing fields' });
  try {
    const certId = `TRAINAI-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    const existing = await query(
      'SELECT id FROM certificates WHERE user_email = $1 AND video_id = $2',
      [userEmail, videoId]
    );
    if (existing.rows.length > 0) {
      return res.json({ success: true, certificateId: existing.rows[0].certificate_id, existed: true });
    }
    const result = await query(
      'INSERT INTO certificates (user_email, user_name, company, video_id, video_title, certificate_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [userEmail, userName || '', company || '', videoId, videoTitle || '', certId]
    );
    res.json({ success: true, certificate: result.rows[0] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── CSV EXPORT ──────────────────────────────────────────────────────────────

app.get('/api/export/progress/:email', async (req, res) => {
  try {
    const result = await query(
      `SELECT vp.*, c.video_title, c.issued_at as cert_issued_at, c.certificate_id,
              qs.score, qs.total, qs.passed as quiz_passed
       FROM video_progress vp
       LEFT JOIN certificates c ON c.user_email = vp.user_email AND c.video_id = vp.video_id
       LEFT JOIN quiz_scores qs ON qs.user_email = vp.user_email AND qs.video_id = vp.video_id
       WHERE vp.user_email = $1
       ORDER BY vp.updated_at DESC`,
      [req.params.email]
    );
    const rows = result.rows;
    const header = 'Module ID,Video Title,Progress %,Completed,Completed At,Quiz Score,Quiz Passed,Certificate ID,Certificate Issued\n';
    const csv = rows.map(r =>
      `${r.video_id},"${r.video_title || ''}",${r.progress_pct},${r.completed},${r.completed_at || ''},${r.score || ''}/${r.total || ''},${r.quiz_passed || ''},${r.certificate_id || ''},${r.cert_issued_at || ''}`
    ).join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="trainai-compliance-${req.params.email}.csv"`);
    res.send(header + csv);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/export/team/:company', async (req, res) => {
  try {
    const result = await query(
      `SELECT u.email, u.name, u.company,
              COUNT(DISTINCT vp.video_id) FILTER (WHERE vp.completed) as completed_count,
              COUNT(DISTINCT c.id) as certificates_count,
              MAX(vp.updated_at) as last_active
       FROM users u
       LEFT JOIN video_progress vp ON vp.user_email = u.email
       LEFT JOIN certificates c ON c.user_email = u.email
       WHERE u.company = $1
       GROUP BY u.email, u.name, u.company
       ORDER BY completed_count DESC`,
      [decodeURIComponent(req.params.company)]
    );
    const rows = result.rows;
    const header = 'Name,Email,Company,Modules Completed,Certificates,Last Active\n';
    const csv = rows.map(r =>
      `"${r.name}","${r.email}","${r.company}",${r.completed_count},${r.certificates_count},"${r.last_active || ''}"`
    ).join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="trainai-team-report.csv"`);
    res.send(header + csv);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── AI CHAT ─────────────────────────────────────────────────────────────────

app.post('/api/chat', async (req, res) => {
  const { messages, context, userEmail } = req.body;
  if (!messages || !Array.isArray(messages)) return res.status(400).json({ error: 'Messages required' });

  const systemPrompt = `You are an expert AI training coach for TrainAI, a platform that teaches business professionals how to use AI tools effectively. You help learners understand concepts from their training videos, answer questions about AI tools like ChatGPT, Claude, and automation platforms, and encourage their learning journey.

${context ? `Current training context: ${context}` : ''}

Keep responses concise (2-4 sentences), practical, and encouraging. If someone asks about a specific AI tool or workflow, give concrete, actionable advice. Never say you can't help — always provide useful guidance.`;

  const anthropic = getAnthropic();
  if (!anthropic) {
    return res.json({
      reply: "The AI coach is not configured yet — add your ANTHROPIC_API_KEY to enable this feature. In the meantime, check out the learning checklist and companion workbook for this module!"
    });
  }

  try {
    const response = await anthropic.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 400,
      system: systemPrompt,
      messages: messages.slice(-10).map((m: any) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    });

    const reply = response.content[0]?.type === 'text'
      ? response.content[0].text
      : 'I had trouble generating a response. Please try again.';

    // Persist message to DB
    if (userEmail) {
      await query(
        'INSERT INTO chat_messages (user_email, role, content) VALUES ($1, $2, $3)',
        [userEmail, 'assistant', reply]
      ).catch(() => {});
    }

    res.json({ reply });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── HEALTH ──────────────────────────────────────────────────────────────────

app.get('/api/health', async (_req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', db: 'connected', timestamp: new Date().toISOString() });
  } catch {
    res.json({ status: 'ok', db: 'disconnected', timestamp: new Date().toISOString() });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`TrainAI API server running on port ${PORT}`);
});
