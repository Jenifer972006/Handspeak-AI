// HandSpeak AI - Configuration
const CONFIG = {
  API_URL: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api'
    : '/api',
  APP_NAME: 'HandSpeak AI'
};

// API Helper
async function apiCall(endpoint, method = 'GET', data = null, auth = true) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = localStorage.getItem('hs_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  const opts = { method, headers };
  if (data && method !== 'GET') opts.body = JSON.stringify(data);
  try {
    const res = await fetch(CONFIG.API_URL + endpoint, opts);
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Request failed');
    return json;
  } catch (err) {
    throw err;
  }
}

// Toast notifications
function showToast(message, type = 'info') {
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const colors = { success: '#10b981', error: '#ef4444', info: '#00d4aa', warning: '#f59e0b' };
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.borderLeft = `4px solid ${colors[type]}`;
  t.innerHTML = `<span style="font-size:1.2rem">${icons[type]}</span><span>${message}</span>`;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = '0.3s'; setTimeout(() => t.remove(), 300); }, 3500);
}

// Auth helpers
function getToken() { return localStorage.getItem('hs_token'); }
function getUser() { try { return JSON.parse(localStorage.getItem('hs_user') || '{}'); } catch { return {}; } }
function isLoggedIn() { return !!getToken(); }
function logout() {
  localStorage.removeItem('hs_token');
  localStorage.removeItem('hs_user');
  window.location.href = '/';
}

// Redirect if not logged in
function requireAuth() {
  if (!isLoggedIn()) { window.location.href = '/'; }
}
