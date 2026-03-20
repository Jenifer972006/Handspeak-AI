const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// Comprehensive medical knowledge base
const medicalKB = {
  keywords: {
    fever: {
      en: { info: "Fever is a body temperature above 38°C (100.4°F). It's usually a sign that your body is fighting an infection.", remedies: ["Rest and stay hydrated", "Take paracetamol (500mg-1g every 4-6 hours)", "Apply cool wet cloth on forehead", "Wear light clothing"], warning: "Seek immediate help if temperature exceeds 103°F, or if accompanied by stiff neck, severe headache, or rash." },
      ta: { info: "காய்ச்சல் என்பது உடல் வெப்பநிலை 38°C க்கு மேல் இருப்பது. இது பொதுவாக உடல் நோய்த்தொற்றை எதிர்க்கும் அறிகுறி.", remedies: ["ஓய்வெடுத்து நீரேற்றமாக இருங்கள்", "பாராசிட்டமால் (500மி.கி) எடுக்கவும்", "நெற்றியில் குளிர்ந்த துணி வைக்கவும்"], warning: "வெப்பநிலை 103°F ஐ தாண்டினால் உடனடியாக மருத்துவரை அணுகவும்." }
    },
    headache: {
      en: { info: "Headaches can range from tension headaches to migraines. Common triggers include stress, dehydration, and lack of sleep.", remedies: ["Drink plenty of water", "Rest in a dark quiet room", "Take ibuprofen or paracetamol", "Apply cold/warm compress to head"], warning: "Seek emergency care for sudden severe headache, headache with fever/stiff neck, or after head injury." },
      ta: { info: "தலைவலி பதட்டம், நீரிழப்பு மற்றும் தூக்கமின்மையால் ஏற்படலாம்.", remedies: ["அதிக தண்ணீர் குடிக்கவும்", "இருட்டான அமைதியான அறையில் ஓய்வெடுக்கவும்", "பாராசிட்டமால் எடுக்கவும்"], warning: "திடீர் கடுமையான தலைவலிக்கு உடனடியாக மருத்துவரை அணுகவும்." }
    },
    cough: {
      en: { info: "Cough can be dry or productive. It's often caused by cold, flu, allergies, or respiratory infections.", remedies: ["Drink warm water with honey and ginger", "Steam inhalation", "Take cough syrup as needed", "Avoid cold drinks and dust"], warning: "See a doctor if cough lasts more than 3 weeks, produces blood, or is accompanied by breathing difficulty." },
      ta: { info: "இருமல் சளி, காய்ச்சல், அலர்ஜி அல்லது சுவாச நோய்த்தொற்றினால் ஏற்படலாம்.", remedies: ["தேன் மற்றும் இஞ்சி சேர்த்த வெதுவெதுப்பான தண்ணீர் குடிக்கவும்", "நீராவி சுவாசிக்கவும்", "குளிர்ந்த பானங்களை தவிர்க்கவும்"], warning: "3 வாரங்களுக்கும் மேல் இருமல் இருந்தால் மருத்துவரை அணுகவும்." }
    },
    diabetes: {
      en: { info: "Diabetes is a chronic condition where the body cannot properly regulate blood sugar. Type 1 and Type 2 are most common.", remedies: ["Monitor blood glucose regularly", "Follow prescribed medication (Metformin, Insulin)", "Eat balanced low-sugar diet", "Exercise 30 min daily", "Avoid sugary foods and drinks"], warning: "Emergency: If blood sugar is below 70 mg/dL (hypoglycemia), eat sugar immediately. Above 300 mg/dL requires immediate medical attention." },
      ta: { info: "நீரிழிவு என்பது உடல் இரத்த சர்க்கரையை சரியாக கட்டுப்படுத்த முடியாத நாட்பட்ட நோய்.", remedies: ["இரத்த சர்க்கரையை தொடர்ந்து கண்காணிக்கவும்", "மருத்துவர் பரிந்துரைத்த மருந்தை எடுக்கவும்", "சர்க்கரை கொண்ட உணவுகளை தவிர்க்கவும்"], warning: "இரத்த சர்க்கரை 70 க்கும் குறைவாக இருந்தால் உடனடியாக சர்க்கரை உட்கொள்ளவும்." }
    },
    bp: {
      en: { info: "High blood pressure (hypertension) occurs when blood pressure consistently reads 130/80 mmHg or higher.", remedies: ["Reduce salt intake", "Exercise regularly", "Take prescribed medications (Amlodipine, Losartan)", "Avoid stress", "Quit smoking and alcohol"], warning: "BP above 180/120 is a hypertensive crisis — go to the emergency room immediately." },
      ta: { info: "உயர் இரத்த அழுத்தம் இரத்த அழுத்தம் 130/80 mmHg அல்லது அதிகமாக இருக்கும்போது ஏற்படுகிறது.", remedies: ["உப்பு உட்கொள்ளலை குறைக்கவும்", "தொடர்ந்து உடற்பயிற்சி செய்யுங்கள்", "மருத்துவர் பரிந்துரைத்த மருந்தை எடுக்கவும்"], warning: "BP 180/120 க்கு மேல் இருந்தால் உடனடியாக மருத்துவமனைக்கு செல்லவும்." }
    },
    cold: {
      en: { info: "Common cold is a viral infection of the upper respiratory tract. Symptoms include runny nose, sneezing, sore throat.", remedies: ["Rest and drink warm fluids", "Honey with warm water and lemon", "Steam inhalation with eucalyptus", "Vitamin C supplements", "Cetirizine for congestion"], warning: "See a doctor if symptoms persist beyond 10 days or if you develop high fever or breathing difficulty." },
      ta: { info: "சாதாரண சளி மேல் சுவாச பாதையின் வைரஸ் தொற்றாகும்.", remedies: ["ஓய்வெடுத்து வெதுவெதுப்பான திரவங்கள் குடிக்கவும்", "தேன் மற்றும் எலுமிச்சை சேர்த்த வெதுவெதுப்பான தண்ணீர் குடிக்கவும்", "நீராவி சுவாசிக்கவும்"], warning: "10 நாட்களுக்கும் மேல் அறிகுறிகள் நீடித்தால் மருத்துவரை அணுகவும்." }
    },
    stomach: {
      en: { info: "Stomach pain can be caused by indigestion, gastritis, food poisoning, or more serious conditions.", remedies: ["Drink plenty of water", "Eat light meals (rice, banana, toast)", "Avoid spicy and oily foods", "ORS for dehydration", "Antacids for acidity"], warning: "Seek immediate care for severe abdominal pain, blood in stool, or pain with high fever." },
      ta: { info: "வயிற்று வலி செரிமான சிக்கல்கள், காஸ்ட்ரிடிஸ் அல்லது உணவு விஷமேற்றத்தால் ஏற்படலாம்.", remedies: ["அதிக தண்ணீர் குடிக்கவும்", "இலகு உணவு சாப்பிடுங்கள்", "காரமான உணவுகளை தவிர்க்கவும்"], warning: "கடுமையான வயிற்று வலிக்கு உடனடியாக மருத்துவரை அணுகவும்." }
    },
    anxiety: {
      en: { info: "Anxiety is a feeling of worry, nervousness, or unease about something with an uncertain outcome.", remedies: ["Practice deep breathing exercises", "Meditation and yoga", "Regular exercise", "Limit caffeine", "Talk to a trusted person"], warning: "If anxiety severely impacts daily life, consult a mental health professional." },
      ta: { info: "கவலை என்பது நிச்சயமற்ற ஒன்றைப் பற்றிய கவலை அல்லது பதட்டம்.", remedies: ["ஆழமான சுவாச பயிற்சிகள் செய்யுங்கள்", "தியானம் மற்றும் யோகா செய்யுங்கள்", "தொடர்ந்து உடற்பயிற்சி செய்யுங்கள்"], warning: "கவலை அன்றாட வாழ்க்கையை கடுமையாக பாதித்தால் மனநல நிபுணரை அணுகவும்." }
    }
  },
  getResponse(query, lang = 'en') {
    query = query.toLowerCase();
    for (const [key, data] of Object.entries(this.keywords)) {
      const synonyms = {
        fever: ['fever', 'temperature', 'hot', 'ககாய்ச்சல்', 'காய்ச்சல்'],
        headache: ['headache', 'head pain', 'migraine', 'தலைவலி'],
        cough: ['cough', 'coughing', 'இருமல்'],
        diabetes: ['diabetes', 'sugar', 'blood sugar', 'நீரிழிவு'],
        bp: ['blood pressure', 'bp', 'hypertension', 'இரத்த அழுத்தம்'],
        cold: ['cold', 'flu', 'runny nose', 'sneezing', 'சளி'],
        stomach: ['stomach', 'abdomen', 'gastric', 'vomit', 'nausea', 'வயிறு'],
        anxiety: ['anxiety', 'stress', 'worry', 'nervous', 'கவலை']
      };
      if (synonyms[key] && synonyms[key].some(s => query.includes(s))) {
        const d = data[lang] || data['en'];
        return { condition: key, ...d, found: true };
      }
    }
    return { found: false, message: lang === 'ta' ? 'மன்னிக்கவும், இந்த கேள்விக்கான தகவல் என்னிடம் இல்லை. தயவுசெய்து மருத்துவரை அணுகவும்.' : 'I could not find specific information for your query. Please consult a qualified medical professional for accurate diagnosis and treatment.' };
  }
};

router.post('/message', authMiddleware, (req, res) => {
  const { message, language } = req.body;
  if (!message) return res.status(400).json({ message: 'Message required' });
  const result = medicalKB.getResponse(message, language || 'en');
  res.json({ response: result, timestamp: new Date() });
});

// Public chatbot (no auth for demo)
router.post('/public', (req, res) => {
  const { message, language } = req.body;
  if (!message) return res.status(400).json({ message: 'Message required' });
  const result = medicalKB.getResponse(message, language || 'en');
  res.json({ response: result, timestamp: new Date() });
});

module.exports = router;
