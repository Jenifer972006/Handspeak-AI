// HandSpeak AI — Dictionary & Learn JS

// ─── Dictionary ─────────────────────────────────
function initDictionary() {
  renderAlphabet();
  renderDictWords(Object.entries(SIGN_DATA.words));
}

function renderAlphabet() {
  const grid = document.getElementById('alphabetGrid');
  if (!grid || grid.children.length > 0) return;
  Object.entries(SIGN_DATA.alphabet).forEach(([letter, data]) => {
    const card = document.createElement('div');
    card.style.cssText = 'display:flex;flex-direction:column;align-items:center;padding:10px;background:rgba(255,255,255,0.05);border-radius:10px;min-width:56px;cursor:pointer;transition:all 0.2s;border:1px solid transparent';
    card.innerHTML = `<span style="font-size:1.8rem">${data.emoji}</span><span style="font-size:0.75rem;margin-top:4px;font-weight:600">${letter.toUpperCase()}</span>`;
    card.title = data.desc;
    card.onmouseover = () => card.style.borderColor = 'var(--teal)';
    card.onmouseout = () => card.style.borderColor = 'transparent';
    card.onclick = () => showToast(`${letter.toUpperCase()}: ${data.desc}`, 'info');
    grid.appendChild(card);
  });
}

function renderDictWords(entries) {
  const grid = document.getElementById('dictGrid');
  if (!grid) return;
  grid.innerHTML = '';
  entries.forEach(([word, data]) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.cssText = 'text-align:center;cursor:pointer;transition:all 0.2s;padding:1.25rem';
    card.innerHTML = `
      <div style="font-size:2.5rem;margin-bottom:0.5rem">${data.leftHand || '🤚'} ${data.rightHand || '✋'}</div>
      <div style="font-weight:700;font-size:0.95rem;margin-bottom:0.25rem">${word}</div>
      ${globalLang !== 'en' && data.translations?.[globalLang] ? `<div style="font-size:0.82rem;color:var(--teal)">${data.translations[globalLang]}</div>` : ''}
      <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.3rem">${data.desc}</div>
    `;
    card.onmouseover = () => { card.style.borderColor = 'var(--teal)'; card.style.transform = 'translateY(-4px)'; };
    card.onmouseout = () => { card.style.borderColor = 'var(--card-border)'; card.style.transform = ''; };
    card.onclick = () => {
      document.getElementById('translateInput').value = word;
      translateToSign();
      showSection('translate');
    };
    grid.appendChild(card);
  });
}

function searchDictionary() {
  const q = document.getElementById('dictSearch').value.toLowerCase();
  const filtered = Object.entries(SIGN_DATA.words).filter(([word]) => word.includes(q));
  renderDictWords(filtered);
}

function filterDict(category, btn) {
  document.querySelectorAll('#dictCategories .lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (category === 'all') {
    renderDictWords(Object.entries(SIGN_DATA.words));
  } else {
    const filtered = Object.entries(SIGN_DATA.words).filter(([, data]) => data.category === category);
    renderDictWords(filtered);
  }
}

// ─── Learn Section ────────────────────────────────
const LESSONS = [
  {
    title: '🙌 Lesson 1: Basic Greetings',
    words: ['hello', 'goodbye', 'thank you', 'please', 'sorry'],
    color: 'rgba(0,212,170,0.1)',
    border: 'rgba(0,212,170,0.3)'
  },
  {
    title: '🏥 Lesson 2: Medical Signs',
    words: ['help', 'doctor', 'medicine', 'pain', 'hospital'],
    color: 'rgba(233,69,96,0.1)',
    border: 'rgba(233,69,96,0.3)'
  },
  {
    title: '👨‍👩‍👧 Lesson 3: Family & Home',
    words: ['mother', 'father', 'family', 'child', 'home'],
    color: 'rgba(245,166,35,0.1)',
    border: 'rgba(245,166,35,0.3)'
  },
  {
    title: '🔢 Lesson 4: Numbers',
    words: ['one', 'two', 'three', 'four', 'five'],
    color: 'rgba(124,58,237,0.1)',
    border: 'rgba(124,58,237,0.3)'
  }
];

function initLearn() {
  const container = document.getElementById('learnContent');
  if (!container || container.children.length > 0) return;

  LESSONS.forEach((lesson, li) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.cssText = `background:${lesson.color};border-color:${lesson.border}`;
    let wordsHtml = lesson.words.map(w => {
      const s = SIGN_DATA.words[w];
      return s ? `<div style="text-align:center;padding:8px;background:rgba(255,255,255,0.05);border-radius:8px">
        <div style="font-size:1.8rem">${s.rightHand || s.emoji || '👋'}</div>
        <div style="font-size:0.78rem;font-weight:600;margin-top:3px">${w}</div>
      </div>` : '';
    }).join('');
    card.innerHTML = `
      <h3 style="margin-bottom:1rem">${lesson.title}</h3>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;margin-bottom:1rem">${wordsHtml}</div>
      <button class="btn-teal" style="width:100%;font-size:0.85rem" onclick="startLesson(${li})">▶️ Start Lesson</button>
    `;
    container.appendChild(card);
  });

  // Quiz card
  document.getElementById('practiceCard').style.display = 'block';
  nextQuiz();
}

function startLesson(idx) {
  const lesson = LESSONS[idx];
  const signs = lesson.words.map(w => SIGN_DATA.getSign(w, globalLang)).filter(s => s.found);
  if (signs.length === 0) return;

  // Put into translate section and play
  document.getElementById('translateInput').value = lesson.words.join(' ');
  translateToSign();
  showSection('translate');
}

// Quiz
let quizWord = '';
let quizScore = 0;
function nextQuiz() {
  const words = Object.keys(SIGN_DATA.words);
  const idx = Math.floor(Math.random() * words.length);
  quizWord = words[idx];
  const sign = SIGN_DATA.words[quizWord];
  document.getElementById('quizSign').textContent = `${sign.leftHand || '🤚'} ${sign.rightHand || '✋'}`;
  document.getElementById('quizFeedback').textContent = '';

  // Generate options
  const options = [quizWord];
  while (options.length < 4) {
    const r = words[Math.floor(Math.random() * words.length)];
    if (!options.includes(r)) options.push(r);
  }
  // Shuffle
  options.sort(() => Math.random() - 0.5);

  const container = document.getElementById('quizOptions');
  container.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.style.cssText = 'padding:0.75rem;border:1px solid var(--card-border);background:rgba(255,255,255,0.05);color:var(--text);border-radius:8px;cursor:pointer;font-family:inherit;font-size:0.9rem;transition:all 0.2s';
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt, btn);
    container.appendChild(btn);
  });
}

function checkAnswer(choice, btn) {
  const isCorrect = choice === quizWord;
  btn.style.background = isCorrect ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)';
  btn.style.borderColor = isCorrect ? '#10b981' : '#ef4444';
  document.getElementById('quizFeedback').innerHTML = isCorrect
    ? `✅ Correct! "${quizWord}" — ${SIGN_DATA.words[quizWord].desc}`
    : `❌ That was "${quizWord}". Keep practicing!`;
  if (isCorrect) { quizScore++; speakText('Correct! ' + quizWord); }
  // Disable all buttons
  document.querySelectorAll('#quizOptions button').forEach(b => b.disabled = true);
}
