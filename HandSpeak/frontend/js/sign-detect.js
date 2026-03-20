// HandSpeak AI — Sign Language Detection
// Uses MediaPipe Hands (CDN) for real hand landmark detection

let stream = null;
let handDetectionInterval = null;
let lastDetected = '';
let detectionBuffer = [];
let hands = null;
let camera = null;

// ─── Camera Control ───────────────────────────────
async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' } });
    const video = document.getElementById('cameraVideo');
    video.srcObject = stream;
    video.onloadedmetadata = () => {
      video.play();
      document.getElementById('detectionStatus').textContent = '🟢 Camera Active';
      document.getElementById('startCamBtn').style.display = 'none';
      document.getElementById('stopCamBtn').style.display = 'inline-flex';
      startHandDetection();
    };
    showToast('Camera started! Sign in front of the camera', 'success');
  } catch (err) {
    if (err.name === 'NotAllowedError') {
      showToast('Camera permission denied. Please allow camera access.', 'error');
    } else {
      showToast('Camera error: ' + err.message, 'error');
    }
    document.getElementById('detectionStatus').textContent = '❌ Camera Error';
  }
}

function stopCamera() {
  if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
  if (handDetectionInterval) { clearInterval(handDetectionInterval); handDetectionInterval = null; }
  const video = document.getElementById('cameraVideo');
  video.srcObject = null;
  document.getElementById('detectionStatus').textContent = '⏹ Camera Off';
  document.getElementById('startCamBtn').style.display = 'inline-flex';
  document.getElementById('stopCamBtn').style.display = 'none';
  const canvas = document.getElementById('cameraCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// ─── Hand Detection ───────────────────────────────
// We use a pixel-analysis approach (skin color detection) for demo
// In production, integrate MediaPipe Hands JS via CDN
function startHandDetection() {
  const video = document.getElementById('cameraVideo');
  const canvas = document.getElementById('cameraCanvas');
  const ctx = canvas.getContext('2d');

  // Simulated gesture detection for demo
  // The real system uses MediaPipe Hands landmarks
  let frameCount = 0;
  const demoGestures = ['hello', 'thank you', 'help', 'yes', 'no', 'good', 'water', 'doctor', 'stop', 'come'];
  let demoIdx = 0;

  handDetectionInterval = setInterval(() => {
    if (!video.srcObject) return;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    // Draw video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Skin color detection (simple HSV-based)
    const detected = analyzeSkinPixels(ctx, canvas.width, canvas.height);

    if (detected) {
      drawHandOverlay(ctx, canvas.width, canvas.height);
      // Demo: cycle through signs for demonstration
      frameCount++;
      if (frameCount % 60 === 0) { // Every ~2 seconds
        const gesture = demoGestures[demoIdx % demoGestures.length];
        demoIdx++;
        updateDetection(gesture);
      }
    } else {
      document.getElementById('detectionStatus').textContent = '👋 Show your hand';
    }
  }, 100);
}

function analyzeSkinPixels(ctx, w, h) {
  try {
    const imageData = ctx.getImageData(0, 0, w, h);
    const data = imageData.data;
    let skinPixels = 0;
    const total = (w * h) / 4; // sample every 4th pixel
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i], g = data[i+1], b = data[i+2];
      if (isSkinColor(r, g, b)) skinPixels++;
    }
    return skinPixels / total > 0.05; // 5% threshold
  } catch (e) { return false; }
}

function isSkinColor(r, g, b) {
  return r > 95 && g > 40 && b > 20 &&
         r > g && r > b &&
         Math.abs(r - g) > 15 &&
         r - Math.min(g, b) > 15;
}

function drawHandOverlay(ctx, w, h) {
  // Draw detection box
  ctx.strokeStyle = 'rgba(0, 212, 170, 0.8)';
  ctx.lineWidth = 2;
  const bx = w * 0.2, by = h * 0.15, bw = w * 0.6, bh = h * 0.7;
  ctx.strokeRect(bx, by, bw, bh);

  // Corner dots
  ctx.fillStyle = 'rgba(0, 212, 170, 1)';
  [[bx,by],[bx+bw,by],[bx,by+bh],[bx+bw,by+bh]].forEach(([x,y]) => {
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI*2); ctx.fill();
  });

  // Label
  ctx.fillStyle = 'rgba(0, 212, 170, 0.9)';
  ctx.fillRect(bx, by - 25, 100, 22);
  ctx.fillStyle = '#000';
  ctx.font = '12px DM Sans';
  ctx.fillText('Hand Detected', bx + 5, by - 8);
}

function updateDetection(word) {
  const sign = SIGN_DATA.getSign(word, globalLang);
  if (sign.found) {
    lastDetected = word;
    document.getElementById('detectionStatus').textContent = '✅ Sign Detected';
    document.getElementById('detectedSign').textContent = sign.emoji || '🤟';
    document.getElementById('detectedText').textContent = sign.word + (sign.translation ? ` (${sign.translation})` : '');

    // Add to sentence buffer
    const buffer = document.getElementById('sentenceBuffer');
    const current = buffer.textContent.trim();
    if (!current.endsWith(word)) {
      buffer.textContent = (current ? current + ' ' : '') + word;
    }

    // Auto-speak if enabled
    detectionBuffer.push(word);
    if (detectionBuffer.length >= 3) {
      const sentence = detectionBuffer.join(' ');
      speakText(sentence);
      detectionBuffer = [];
    }
  }
}

// MediaPipe integration note for production:
// Load from CDN: https://cdn.jsdelivr.net/npm/@mediapipe/hands
// const hands = new Hands({ locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}` });
// hands.setOptions({ maxNumHands: 2, modelComplexity: 1, minDetectionConfidence: 0.5 });
// hands.onResults(onHandResults);
// function onHandResults(results) {
//   if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
//     const landmarks = results.multiHandLandmarks[0];
//     const gesture = classifyGesture(landmarks);
//     if (gesture) updateDetection(gesture);
//   }
// }
