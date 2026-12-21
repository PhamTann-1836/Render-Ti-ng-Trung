const express = require('express');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createClient } = require('@supabase/supabase-js');
const vm = require('vm');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json({ limit: '100kb' }));

// Tự động chuyển toàn bộ website cũ sang website mới
app.use((req, res) => {
  res.redirect(302, 'https://trung-van-quiz-worker.dnew8d.workers.dev/');
});

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;
const jwtSecret = process.env.JWT_SECRET;
let supabase = null;
let questionBank = [];
try {
  const source = fs.readFileSync(path.join(__dirname, 'public', 'data.js'), 'utf8');
  const sandbox = {};
  vm.runInNewContext(source + '\nthis.__questions = QUESTIONS_DATA;', sandbox, { timeout: 2000 });
  questionBank = sandbox.__questions || [];
} catch (e) { console.error('Could not load question bank:', e.message); }
if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

function configReady(res) {
  if (!supabase || !jwtSecret) {
    res.status(503).json({ error: 'Máy chủ chưa được cấu hình Supabase hoặc JWT_SECRET.' });
    return false;
  }
  return true;
}
function makeToken(account) {
  return jwt.sign({ sub: account.id, username: account.username }, jwtSecret, { expiresIn: '14d' });
}
async function requireAuth(req, res, next) {
  if (!configReady(res)) return;
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  try {
    if (!token) throw new Error('missing token');
    req.user = jwt.verify(token, jwtSecret);
    next();
  } catch (_) { res.status(401).json({ error: 'Phiên đăng nhập hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại.' }); }
}

app.post('/api/auth/register', async (req, res) => {
  if (!configReady(res)) return;
  try {
    const username = String(req.body.username || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) return res.status(400).json({ error: 'Tên đăng nhập gồm 3–20 ký tự, chỉ dùng chữ không dấu, số và dấu gạch dưới.' });
    if (password.length < 6 || password.length > 72) return res.status(400).json({ error: 'Mật khẩu phải có từ 6 đến 72 ký tự.' });
    const password_hash = await bcrypt.hash(password, 12);
    const { data, error } = await supabase.from('quiz_accounts').insert({ username, password_hash }).select('id,username,created_at').single();
    if (error) {
      if (error.code === '23505') return res.status(409).json({ error: 'Tên đăng nhập này đã được sử dụng.' });
      throw error;
    }
    res.status(201).json({ token: makeToken(data), user: { username: data.username } });
  } catch (e) { console.error('register:', e.message); res.status(500).json({ error: 'Không thể tạo tài khoản lúc này.' }); }
});

app.post('/api/auth/login', async (req, res) => {
  if (!configReady(res)) return;
  try {
    const username = String(req.body.username || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const { data, error } = await supabase.from('quiz_accounts').select('id,username,password_hash').eq('username', username).maybeSingle();
    if (error) throw error;
    if (!data || !(await bcrypt.compare(password, data.password_hash))) return res.status(401).json({ error: 'Tên đăng nhập hoặc mật khẩu không đúng.' });
    res.json({ token: makeToken(data), user: { username: data.username } });
  } catch (e) { console.error('login:', e.message); res.status(500).json({ error: 'Không thể đăng nhập lúc này.' }); }
});

app.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: { username: req.user.username } }));

app.post('/api/attempts', requireAuth, async (req, res) => {
  try {
    const test_number = Number(req.body.test_number);
    const duration_seconds = Math.max(0, Math.min(86400, Number(req.body.duration_seconds) || 0));
    const answers = req.body.answers;
    if (!Number.isInteger(test_number) || test_number < 1 || test_number > 15) return res.status(400).json({ error: 'Đề thi không hợp lệ.' });
    const questions = questionBank.filter(q => Number(q.test) === test_number);
    if (questions.length !== 30 || !Array.isArray(answers) || answers.length !== questions.length) return res.status(400).json({ error: 'Dữ liệu bài làm không hợp lệ.' });
    let correct_count = 0;
    questions.forEach((q, i) => { if (Number.isInteger(answers[i]) && answers[i] === Number(q.ans)) correct_count++; });
    const score = Math.round((correct_count / questions.length) * 100) / 10;
    const { error } = await supabase.from('quiz_attempts').insert({
      account_id: req.user.sub, test_number, score, correct_count,
      total_questions: questions.length, duration_seconds
    });
    if (error) throw error;
    res.status(201).json({ saved: true, score, correct_count, total_questions: questions.length });
  } catch (e) { console.error('save attempt:', e.message); res.status(500).json({ error: 'Không lưu được kết quả. Bạn vẫn có thể xem điểm trên màn hình.' }); }
});

app.get('/api/attempts/mine', requireAuth, async (req, res) => {
  try {
    const { data, error } = await supabase.from('quiz_attempts').select('id,test_number,score,correct_count,total_questions,duration_seconds,completed_at').eq('account_id', req.user.sub).order('completed_at', { ascending: false }).limit(100);
    if (error) throw error;
    res.json({ attempts: data || [] });
  } catch (e) { console.error('history:', e.message); res.status(500).json({ error: 'Không tải được lịch sử làm bài.' }); }
});

app.get('/api/stats', async (req, res) => {
  if (!configReady(res)) return;
  try {
    const { data, error } = await supabase.from('quiz_attempts').select('test_number,score,account_id');
    if (error) throw error;
    const rows = data || [];
    const stats = Array.from({ length: 15 }, (_, i) => {
      const test = i + 1;
      const list = rows.filter(r => Number(r.test_number) === test);
      const unique = new Set(list.map(r => r.account_id));
      const avg = list.length ? list.reduce((sum, r) => sum + Number(r.score), 0) / list.length : 0;
      return { test_number: test, attempts: list.length, participants: unique.size,
        average_score: Math.round(avg * 100) / 100, passed: list.filter(r => Number(r.score) >= 8).length };
    });
    res.json({ total_attempts: rows.length, tests: stats });
  } catch (e) { console.error('stats:', e.message); res.status(500).json({ error: 'Không tải được thống kê.' }); }
});

app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', message: 'Trung Van Quiz Server Running' }));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(PORT, '0.0.0.0', () => console.log(`Server is running on port ${PORT}`));
