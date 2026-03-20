// HandSpeak AI — Dashboard JS
requireAuth();

let globalLang = 'en';
let currentSection = 'home';

// ─── Init ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadUserInfo();
  loadPatientCount();
  showSection('home');
});

function loadUserInfo() {
  const user = getUser();
  const profile = user.profile || {};
  document.getElementById('sidebarUserName').textContent = profile.name || user.email || 'User';
  document.getElementById('sidebarUserRole').textContent = profile.role ? profile.role.replace('_', ' ') : 'Member';
}

// ─── Section Navigation ─────────────────────────
function showSection(name) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById('section-' + name);
  if (sec) sec.classList.add('active');
  // Highlight nav
  document.querySelectorAll('.nav-item').forEach(n => {
    if (n.getAttribute('onclick') && n.getAttribute('onclick').includes(`'${name}'`)) n.classList.add('active');
  });
  currentSection = name;
  const titles = {
    home: ['Dashboard', 'Welcome to HandSpeak AI'],
    sign: ['Sign Language Detection', 'Detect & translate sign language in real-time'],
    voice: ['Voice Assist', 'Voice-first accessibility mode'],
    translate: ['Text to Sign', 'Convert text or speech to sign language'],
    chatbot: ['Medical Chatbot', 'Get health guidance from MediBot'],
    patients: ['Patient Records', 'Manage patient information'],
    dictionary: ['Sign Dictionary', 'Browse ISL vocabulary'],
    learn: ['Learn Signs', 'Interactive ISL learning']
  };
  const [title, sub] = titles[name] || ['HandSpeak AI', ''];
  document.getElementById('pageTitle').textContent = title;
  document.getElementById('pageSubtitle').textContent = sub;

  // Lazy init
  if (name === 'dictionary') initDictionary();
  if (name === 'learn') initLearn();
  if (name === 'patients') loadPatients();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ─── Language ────────────────────────────────────
function setGlobalLang(lang, btn) {
  globalLang = lang;
  document.querySelectorAll('#globalLangSelector .lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showToast(`Language: ${SIGN_DATA.langNames[lang]}`, 'info');
}

// ─── Patient count for stats ─────────────────────
async function loadPatientCount() {
  try {
    const data = await apiCall('/patients');
    document.getElementById('statPatients').textContent = data.total || 0;
  } catch (e) {}
}

// ─── Text to Sign ────────────────────────────────
let signQueue = [];
let signPlaying = false;
let signPaused = false;
let signIdx = 0;

function switchInput(mode) {
  document.getElementById('typeBtn').classList.toggle('active', mode === 'type');
  document.getElementById('speakBtn').classList.toggle('active', mode === 'speak');
  if (mode === 'speak') startInputSpeech();
}

function startInputSpeech() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    showToast('Speech recognition not supported in this browser', 'error'); return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const r = new SR();
  r.lang = globalLang === 'ta' ? 'ta-IN' : globalLang === 'hi' ? 'hi-IN' : 'en-IN';
  r.continuous = false;
  document.getElementById('micStatus').style.display = 'block';
  r.onresult = (e) => {
    document.getElementById('translateInput').value = e.results[0][0].transcript;
    document.getElementById('micStatus').style.display = 'none';
    translateToSign();
  };
  r.onerror = () => { document.getElementById('micStatus').style.display = 'none'; };
  r.onend = () => { document.getElementById('micStatus').style.display = 'none'; };
  r.start();
}

function translateToSign() {
  const text = document.getElementById('translateInput').value.trim();
  if (!text) { showToast('Please enter text first', 'warning'); return; }
  signQueue = SIGN_DATA.sentenceToSigns(text, globalLang);
  renderSignSequence(signQueue);
  signIdx = 0;
  signPlaying = false;
  document.getElementById('playSignBtn').style.display = 'inline-flex';
  document.getElementById('pauseSignBtn').style.display = 'none';
  playSignSequence();
}

function renderSignSequence(queue) {
  const container = document.getElementById('signSequence');
  container.innerHTML = '';
  queue.forEach((item, i) => {
    const chip = document.createElement('div');
    chip.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 12px;background:rgba(255,255,255,0.05);border-radius:12px;cursor:pointer;transition:all 0.2s;border:1px solid transparent';
    chip.innerHTML = `<span style="font-size:1.5rem">${item.emoji || (item.spelled ? item.spelled.map(l=>l.emoji).join('') : '❓')}</span><span style="font-size:0.7rem;color:var(--text-muted)">${item.word}</span>`;
    chip.onclick = () => jumpToSign(i);
    chip.id = 'sign-chip-' + i;
    container.appendChild(chip);
  });
}

function jumpToSign(idx) {
  signIdx = idx;
  showSign(signQueue[idx]);
}

async function playSignSequence() {
  if (signQueue.length === 0) return;
  signPlaying = true;
  signPaused = false;
  document.getElementById('playSignBtn').style.display = 'none';
  document.getElementById('pauseSignBtn').style.display = 'inline-flex';
  const speed = parseInt(document.getElementById('signSpeed').value);
  for (let i = signIdx; i < signQueue.length; i++) {
    if (!signPlaying || signPaused) { signIdx = i; break; }
    signIdx = i;
    // Highlight current chip
    document.querySelectorAll('[id^="sign-chip-"]').forEach(c => c.style.borderColor = 'transparent');
    const chip = document.getElementById('sign-chip-' + i);
    if (chip) chip.style.borderColor = 'var(--teal)';
    showSign(signQueue[i]);
    await sleep(speed);
  }
  if (signPlaying && !signPaused) {
    resetAvatar();
    document.getElementById('playSignBtn').style.display = 'inline-flex';
    document.getElementById('pauseSignBtn').style.display = 'none';
    signPlaying = false;
  }
}

function showSign(item) {
  if (!item) return;
  if (item.found) {
    document.getElementById('avatarHands').innerHTML = `<span id="leftHand">${item.leftHand || '🤚'}</span><span id="rightHand">${item.rightHand || '✋'}</span>`;
    document.getElementById('avatarText').textContent = item.word + (item.translation ? ` • ${item.translation}` : '');
    animateSign();
  } else if (item.spelled) {
    let i = 0;
    const spell = () => {
      if (i < item.spelled.length) {
        document.getElementById('avatarHands').innerHTML = `<span id="leftHand">🤚</span><span id="rightHand">${item.spelled[i].emoji}</span>`;
        document.getElementById('avatarText').textContent = item.spelled[i].letter.toUpperCase();
        i++; setTimeout(spell, 400);
      }
    };
    spell();
  }
}

function animateSign() {
  const body = document.getElementById('avatarBody');
  body.style.transform = 'scale(1.1)';
  setTimeout(() => { body.style.transform = 'scale(1)'; }, 200);
}

function resetAvatar() {
  document.getElementById('avatarHands').innerHTML = '<span id="leftHand">🤚</span><span id="rightHand">✋</span>';
  document.getElementById('avatarText').textContent = 'Done ✓';
}

function pauseSign() {
  signPaused = true; signPlaying = false;
  document.getElementById('playSignBtn').style.display = 'inline-flex';
  document.getElementById('pauseSignBtn').style.display = 'none';
}

function replaySign() {
  signIdx = 0; signPlaying = false; signPaused = false;
  playSignSequence();
}

function clearTranslate() {
  document.getElementById('translateInput').value = '';
  document.getElementById('signSequence').innerHTML = '';
  signQueue = []; signIdx = 0; signPlaying = false;
  resetAvatar();
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ─── Manual Sign Lookup ──────────────────────────
function lookupSign() {
  const input = document.getElementById('manualSignInput').value.trim();
  if (!input) return;
  const result = document.getElementById('manualSignResult');
  const signs = SIGN_DATA.sentenceToSigns(input, globalLang);
  let html = '<div style="display:flex;flex-wrap:wrap;gap:1rem">';
  signs.forEach(s => {
    if (s.found) {
      html += `<div style="text-align:center;padding:1rem;background:rgba(255,255,255,0.05);border-radius:12px;min-width:120px">
        <div style="font-size:2.5rem">${s.leftHand || '🤚'} ${s.rightHand || '✋'}</div>
        <div style="font-size:0.9rem;margin-top:0.5rem;font-weight:600">${s.word}</div>
        ${s.translation ? `<div style="font-size:0.8rem;color:var(--teal)">${s.translation}</div>` : ''}
        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.25rem">${s.desc || ''}</div>
      </div>`;
    } else if (s.spelled) {
      html += `<div style="text-align:center;padding:1rem;background:rgba(255,255,255,0.05);border-radius:12px">
        <div style="display:flex;gap:4px;justify-content:center">${s.spelled.map(l => `<span style="font-size:1.5rem" title="${l.letter}">${l.emoji}</span>`).join('')}</div>
        <div style="font-size:0.8rem;margin-top:0.5rem;color:var(--text-muted)">${s.word} (spelled)</div>
      </div>`;
    }
  });
  html += '</div>';
  result.innerHTML = html;
}

// ─── Voice Assist ─────────────────────────────────
let voiceRec = null;
let voiceActive = false;

function toggleVoice() {
  if (voiceActive) stopVoice();
  else startVoice();
}

function startVoice() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    showToast('Speech recognition not supported', 'error'); return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  voiceRec = new SR();
  voiceRec.continuous = true;
  voiceRec.lang = globalLang === 'ta' ? 'ta-IN' : globalLang === 'hi' ? 'hi-IN' : 'en-IN';
  document.getElementById('voiceStatus').textContent = '🔴 Listening... speak now';
  document.getElementById('voiceToggleBtn').textContent = '⏹ Stop Listening';
  document.getElementById('voiceVisualizer').style.animation = 'pulse 1s infinite';
  voiceActive = true;
  voiceRec.onresult = (e) => {
    const transcript = Array.from(e.results).map(r => r[0].transcript).join(' ');
    document.getElementById('voiceTranscript').textContent = transcript;
    processVoiceCommand(transcript);
  };
  voiceRec.onerror = () => stopVoice();
  voiceRec.start();
}

function stopVoice() {
  if (voiceRec) voiceRec.stop();
  voiceActive = false;
  document.getElementById('voiceStatus').textContent = 'Tap the microphone to start speaking';
  document.getElementById('voiceToggleBtn').textContent = '🎤 Start Speaking';
  document.getElementById('voiceVisualizer').style.animation = '';
}

function processVoiceCommand(text) {
  const responses = {
    'hello': 'Hello! How can I help you today?',
    'help': 'I am here to help. Please tell me what you need.',
    'doctor': 'I will connect you with a doctor. Please wait.',
    'medicine': 'Please ask a nurse or doctor for your medication.',
    'water': 'I will inform the staff to bring water for you.',
    'pain': 'I understand you are in pain. I am alerting the medical staff immediately.',
    'emergency': '🚨 EMERGENCY ALERT SENT. Medical staff have been notified.',
  };
  const key = Object.keys(responses).find(k => text.toLowerCase().includes(k));
  const response = key ? responses[key] : `You said: "${text}". How can I assist you further?`;
  document.getElementById('voiceResponse').textContent = response;
  speakText(response);
}

function voiceCommand(cmd) {
  document.getElementById('voiceTranscript').textContent = cmd;
  processVoiceCommand(cmd);
}

function speakResponse() {
  const text = document.getElementById('voiceResponse').textContent;
  if (text) speakText(text);
}

function speakText(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = globalLang === 'ta' ? 'ta-IN' : globalLang === 'hi' ? 'hi-IN' : 'en-IN';
    utt.rate = 0.9;
    window.speechSynthesis.speak(utt);
  }
}

function speakDetected() {
  const text = document.getElementById('sentenceBuffer').textContent;
  if (text) speakText(text);
}

function clearSentence() {
  document.getElementById('sentenceBuffer').textContent = '';
  document.getElementById('detectedText').textContent = '—';
  document.getElementById('detectedSign').textContent = '🙌';
}

function addSpace() {
  document.getElementById('sentenceBuffer').textContent += ' ';
}
