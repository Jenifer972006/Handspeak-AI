// HandSpeak AI - Auth JS

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach((b, i) => {
    b.classList.toggle('active', (tab === 'login' && i === 0) || (tab === 'register' && i === 1));
  });
  document.getElementById('loginForm').classList.toggle('active', tab === 'login');
  document.getElementById('registerForm').classList.toggle('active', tab === 'register');
}

function togglePwd(id) {
  const inp = document.getElementById(id);
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (loading) {
    btn.disabled = true;
    btn.innerHTML = '<div class="spinner"></div>';
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.id === 'loginBtn' ? '<span>Sign In</span><span class="btn-icon">→</span>' : '<span>Create Account</span><span class="btn-icon">→</span>';
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const err = document.getElementById('loginError');
  err.classList.add('hidden');
  setLoading('loginBtn', true);
  try {
    const data = await apiCall('/auth/login', 'POST', { email, password }, false);
    localStorage.setItem('hs_token', data.token);
    localStorage.setItem('hs_user', JSON.stringify({ email, userId: data.userId }));
    showToast('Welcome back! 👋', 'success');
    setTimeout(() => {
      window.location.href = data.isProfileComplete ? '/pages/dashboard.html' : '/pages/profile.html';
    }, 800);
  } catch (error) {
    err.textContent = error.message || 'Login failed. Please try again.';
    err.classList.remove('hidden');
    setLoading('loginBtn', false);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;
  const err = document.getElementById('regError');
  err.classList.add('hidden');
  if (password !== confirm) {
    err.textContent = 'Passwords do not match';
    err.classList.remove('hidden');
    return;
  }
  setLoading('regBtn', true);
  try {
    const data = await apiCall('/auth/register', 'POST', { email, password }, false);
    localStorage.setItem('hs_token', data.token);
    localStorage.setItem('hs_user', JSON.stringify({ email, userId: data.userId }));
    showToast('Account created! Let\'s set up your profile 🎉', 'success');
    setTimeout(() => { window.location.href = '/pages/profile.html'; }, 800);
  } catch (error) {
    err.textContent = error.message || 'Registration failed.';
    err.classList.remove('hidden');
    setLoading('regBtn', false);
  }
}

// Auto redirect if already logged in
if (isLoggedIn()) {
  window.location.href = '/pages/dashboard.html';
}
