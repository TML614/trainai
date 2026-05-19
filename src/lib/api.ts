const BASE = '/api';

export type ProgressRecord = {
  id: number;
  user_email: string;
  video_id: number;
  progress_pct: number;
  completed: boolean;
  completed_at: string | null;
};

export type Certificate = {
  id: number;
  user_email: string;
  user_name: string;
  company: string;
  video_id: number;
  video_title: string;
  issued_at: string;
  certificate_id: string;
};

async function safeFetch(url: string, opts?: RequestInit) {
  try {
    const res = await fetch(url, opts);
    return await res.json();
  } catch {
    return { error: 'Network error' };
  }
}

// ── Auth ─────────────────────────────────────────────────────────────────────

export async function apiSignup(email: string, name: string, company: string, role: string) {
  return safeFetch(`${BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, name, company, role }),
  });
}

export async function apiLogin(email: string) {
  return safeFetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
}

// ── Progress ─────────────────────────────────────────────────────────────────

export async function fetchProgress(email: string): Promise<ProgressRecord[]> {
  const data = await safeFetch(`${BASE}/progress/${encodeURIComponent(email)}`);
  return data.progress || [];
}

export async function saveProgress(userEmail: string, videoId: number, progressPct: number, completed: boolean) {
  return safeFetch(`${BASE}/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userEmail, videoId, progressPct, completed }),
  });
}

// ── Quiz ─────────────────────────────────────────────────────────────────────

export async function saveQuizScore(userEmail: string, videoId: number, score: number, total: number, passed: boolean) {
  return safeFetch(`${BASE}/quiz`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userEmail, videoId, score, total, passed }),
  });
}

// ── Certificates ─────────────────────────────────────────────────────────────

export async function fetchCertificates(email: string): Promise<Certificate[]> {
  const data = await safeFetch(`${BASE}/certificates/${encodeURIComponent(email)}`);
  return data.certificates || [];
}

export async function issueCertificate(userEmail: string, userName: string, company: string, videoId: number, videoTitle: string) {
  return safeFetch(`${BASE}/certificates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userEmail, userName, company, videoId, videoTitle }),
  });
}

// ── Export ───────────────────────────────────────────────────────────────────

export function downloadProgressCSV(email: string) {
  window.open(`${BASE}/export/progress/${encodeURIComponent(email)}`, '_blank');
}

export function downloadTeamCSV(company: string) {
  window.open(`${BASE}/export/team/${encodeURIComponent(company)}`, '_blank');
}
