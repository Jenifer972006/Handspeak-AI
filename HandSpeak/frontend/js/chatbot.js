// HandSpeak AI — Medical Chatbot JS
let chatLang = 'en';
let chatHistory = [];

function setChatLang(lang) {
  chatLang = lang;
  document.querySelectorAll('[id^="chatLang"]').forEach(b => b.classList.remove('active'));
  const el = document.getElementById('chatLang' + lang.charAt(0).toUpperCase() + lang.slice(1));
  if (el) el.classList.add('active');
}

function addChatMessage(role, content) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  if (role === 'bot') {
    div.innerHTML = `<div class="msg-avatar">🤖</div><div class="msg-bubble">${content}</div>`;
  } else {
    div.innerHTML = `<div class="msg-bubble">${content}</div><div class="msg-avatar">🧑</div>`;
  }
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

async function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  addChatMessage('user', msg);

  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.id = 'typing-indicator';
  typing.innerHTML = '<div class="msg-avatar">🤖</div><div class="msg-bubble" style="padding:0.75rem 1.2rem"><span style="display:inline-flex;gap:4px"><span style="animation:typing 0.6s infinite">●</span><span style="animation:typing 0.6s 0.2s infinite">●</span><span style="animation:typing 0.6s 0.4s infinite">●</span></span></div>';
  document.getElementById('chatMessages').appendChild(typing);
  document.getElementById('chatMessages').scrollTop = 99999;

  try {
    const data = await apiCall('/chatbot/public', 'POST', { message: msg, language: chatLang }, false);
    document.getElementById('typing-indicator')?.remove();
    const r = data.response;
    if (r.found) {
      let html = `<strong>${r.condition ? r.condition.charAt(0).toUpperCase() + r.condition.slice(1) : 'Health Info'}</strong><br><br>${r.info}`;
      if (r.remedies && r.remedies.length > 0) {
        html += `<div class="msg-remedies"><br><strong>💊 Remedies & Tips:</strong><ul>${r.remedies.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
      }
      if (r.warning) {
        html += `<div class="msg-warning">⚠️ <strong>Warning:</strong> ${r.warning}</div>`;
      }
      html += `<br><small style="color:var(--text-muted)">ℹ️ This is general guidance only. Always consult a qualified doctor.</small>`;
      addChatMessage('bot', html);
      // Auto-speak if voice assist active
      speakText(r.info);
    } else {
      addChatMessage('bot', r.message || 'I could not find specific information. Please consult a doctor for accurate medical advice.');
    }
  } catch (err) {
    document.getElementById('typing-indicator')?.remove();
    // Fallback local response
    addChatMessage('bot', getLocalResponse(msg));
  }
}

function getLocalResponse(msg) {
  const m = msg.toLowerCase();
  if (m.includes('fever') || m.includes('temperature')) return '<strong>Fever</strong><br>Fever is when body temperature exceeds 38°C. Rest well, drink fluids, and take paracetamol. See a doctor if temperature is above 103°F.';
  if (m.includes('headache')) return '<strong>Headache</strong><br>Rest in a quiet room, drink water, apply cold compress. Take paracetamol if needed. Seek care for sudden severe headache.';
  if (m.includes('cough')) return '<strong>Cough</strong><br>Drink warm water with honey and ginger. Avoid cold drinks. Steam inhalation helps. See a doctor if cough persists over 3 weeks.';
  if (m.includes('diabetes') || m.includes('sugar')) return '<strong>Diabetes</strong><br>Monitor blood glucose regularly, follow prescribed medication, eat a balanced low-sugar diet, and exercise daily.';
  if (m.includes('blood pressure') || m.includes('bp')) return '<strong>Blood Pressure</strong><br>Reduce salt, exercise regularly, take prescribed medication. BP above 180/120 is an emergency — go to hospital immediately.';
  return 'Thank you for your question. I recommend consulting a qualified medical professional for accurate diagnosis and personalized treatment. Is there anything else I can help you with?';
}

function quickChat(msg) {
  document.getElementById('chatInput').value = msg;
  sendChatMessage();
}

function chatVoiceInput() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    showToast('Speech not supported', 'error'); return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const r = new SR();
  r.lang = chatLang === 'ta' ? 'ta-IN' : chatLang === 'hi' ? 'hi-IN' : 'en-IN';
  r.onresult = (e) => {
    document.getElementById('chatInput').value = e.results[0][0].transcript;
    sendChatMessage();
  };
  r.start();
  showToast('Listening... speak now 🎤', 'info');
}

// CSS for typing animation
const style = document.createElement('style');
style.textContent = '@keyframes typing { 0%,100%{opacity:0.3} 50%{opacity:1} }';
document.head.appendChild(style);
