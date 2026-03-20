# 🤟 HandSpeak AI — Breaking Communication Barriers

**HandSpeak AI** is a full-stack web application that helps hearing-impaired and visually-impaired people communicate effectively in healthcare, education, and family settings.

---

## 🌟 Features

| Feature | Description |
|---|---|
| 🤟 Sign Language Detection | Camera-based hand gesture detection using skin-pixel analysis (demo) / MediaPipe (production) |
| 🤖 AI Avatar Signing | Animated avatar with hand emojis performs signs for typed/spoken input |
| 🎤 Voice Assist | Full voice-first mode for visually impaired users |
| 🌐 Multilingual | Supports 12 Indian languages (Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Urdu, Odia, English) |
| 🏥 Medical Chatbot | Symptom checker with remedies and medication guidance |
| 👥 Patient Records | Hospital patient management system |
| 📖 Sign Dictionary | ISL-inspired dictionary with hand emoji visuals |
| 📚 Learn Signs | Interactive lessons and quiz system |

---

## 📁 Project Structure

```
HandSpeak/
├── frontend/
│   ├── index.html              # Login page
│   ├── css/
│   │   ├── main.css            # Global styles
│   │   ├── login.css           # Login page styles
│   │   └── dashboard.css       # Dashboard styles
│   ├── js/
│   │   ├── config.js           # API config & helpers
│   │   ├── auth.js             # Login/Register logic
│   │   ├── sign-data.js        # ISL sign dictionary data
│   │   ├── dashboard.js        # Main dashboard logic
│   │   ├── sign-detect.js      # Camera & hand detection
│   │   ├── chatbot.js          # Medical chatbot
│   │   ├── patients.js         # Patient management
│   │   └── dictionary.js       # Sign dictionary & learn
│   └── pages/
│       ├── profile.html        # User profile setup
│       └── dashboard.html      # Main application
│
└── backend/
    ├── server.js               # Express server entry
    ├── .env                    # Environment variables
    ├── package.json
    ├── models/
    │   ├── User.js             # User schema
    │   └── Patient.js          # Patient schema
    ├── routes/
    │   ├── auth.js             # Login/Register API
    │   ├── users.js            # User profile API
    │   ├── patients.js         # Patient CRUD API
    │   ├── chatbot.js          # Medical chatbot API
    │   └── sign.js             # Sign language API
    └── middleware/
        └── auth.js             # JWT authentication
```

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js 18+
- MongoDB (optional — app works without it using in-memory storage)

### 1. Install Backend Dependencies
```bash
cd HandSpeak/backend
npm install
```

### 2. Configure Environment
Edit `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/handspeak
JWT_SECRET=your_super_secret_key_here
```

### 3. Start the Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

### 4. Open the App
Visit: **http://localhost:5000**

---

## 🗃️ Running Without MongoDB

The app works fully without MongoDB using in-memory storage. Data will reset on server restart.

To use MongoDB:
1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Update `MONGO_URI` in `.env`

---

## 🤟 Sign Language Data Sources

### Current Implementation
- Hand emoji-based visual representation
- ISL (Indian Sign Language) inspired mappings
- Comprehensive vocabulary: greetings, medical, family, numbers

### For Production — Real ISL Dataset Sources

1. **INCLUDE Dataset** (Indian Sign Language)
   - URL: https://zenodo.org/record/4010759
   - 263 ISL words, 15 signers

2. **LSA64** (Argentinian SL — transferable)
   - URL: http://facundoq.github.io/datasets/lsa64/

3. **MS-ASL** (American SL — for reference)
   - URL: https://www.microsoft.com/en-us/research/project/ms-asl/

4. **OpenPose / MediaPipe Hands**
   - Real-time hand landmark detection
   - CDN: https://cdn.jsdelivr.net/npm/@mediapipe/hands

### Training Your Own ISL Model

```python
# Step 1: Collect data
# Record videos of each ISL sign (30 frames each, multiple signers)

# Step 2: Extract landmarks using MediaPipe
import mediapipe as mp
mp_hands = mp.solutions.hands

# Step 3: Train CNN or LSTM model
# Input: 21 hand landmarks × 3 coordinates = 63 features
# Output: Sign class (word/letter)

# Recommended architecture:
# LSTM for temporal sequences → 96% accuracy on ISL alphabet

# Step 4: Export as TensorFlow.js model for browser use
```

### MediaPipe Integration (Production)
```html
<!-- Add to dashboard.html -->
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"></script>
```

```javascript
// Replace demo detection in sign-detect.js
const hands = new Hands({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});
hands.setOptions({
  maxNumHands: 2,
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.5
});
hands.onResults(onHandResults);
```

---

## 🌐 Multilingual Support

Supported languages:
| Code | Language | Script |
|------|----------|--------|
| en | English | Latin |
| ta | Tamil | தமிழ் |
| hi | Hindi | हिंदी |
| te | Telugu | తెలుగు |
| kn | Kannada | ಕನ್ನಡ |
| ml | Malayalam | മലയാളം |
| bn | Bengali | বাংলা |
| mr | Marathi | मराठी |
| gu | Gujarati | ગુજરાતી |
| pa | Punjabi | ਪੰਜਾਬੀ |
| ur | Urdu | اردو |
| or | Odia | ଓଡ଼ିଆ |

Speech Recognition uses browser's Web Speech API with Indian language locale codes (e.g., `ta-IN`, `hi-IN`).

---

## 🏥 Hospital Use Case

1. Register patients with communication type (hearing/visually impaired)
2. Patient's preferred language is saved
3. Doctor opens patient record → sees communication needs
4. Communication happens through the appropriate mode
5. Medical chatbot assists with symptom explanation

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/users/profile | Get user profile |
| POST | /api/users/profile | Save user profile |
| GET | /api/patients | List all patients |
| POST | /api/patients | Register patient |
| GET | /api/patients/:id | Get patient |
| PUT | /api/patients/:id | Update patient |
| DELETE | /api/patients/:id | Delete patient |
| POST | /api/chatbot/public | Medical chatbot query |
| POST | /api/sign/text-to-sign | Convert text to signs |
| GET | /api/sign/word/:word | Get sign for word |
| GET | /api/sign/dictionary | Full dictionary |

---

## ⚠️ Disclaimer

The Medical Chatbot provides general health information only. It is **not a substitute for professional medical advice, diagnosis, or treatment**. Always consult a qualified healthcare professional.

---

## 📄 License

MIT License — Free to use, modify, and distribute.

Built with ❤️ for accessibility and inclusion.
