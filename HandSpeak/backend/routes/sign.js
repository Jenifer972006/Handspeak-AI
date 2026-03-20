const express = require('express');
const router = express.Router();

// Comprehensive Sign Language Dictionary using hand emojis
// ISL (Indian Sign Language) inspired mapping with hand emoji representations
const signDictionary = {
  // Alphabet mappings with hand emojis
  alphabet: {
    'a': '👊', 'b': '✋', 'c': '🤏', 'd': '☝️', 'e': '🤞',
    'f': '👌', 'g': '👈', 'h': '🤙', 'i': '🤙', 'j': '🤙',
    'k': '✌️', 'l': '🤟', 'm': '✊', 'n': '✊', 'o': '👌',
    'p': '👇', 'q': '👇', 'r': '🤞', 's': '✊', 't': '👍',
    'u': '✌️', 'v': '✌️', 'w': '🤟', 'x': '☝️', 'y': '🤙', 'z': '☝️'
  },
  // Common words and phrases
  words: {
    // Greetings
    'hello': { emoji: '👋', description: 'Wave hand open', gesture: 'Open hand wave' },
    'hi': { emoji: '👋', description: 'Wave hand', gesture: 'Quick hand wave' },
    'goodbye': { emoji: '👋', description: 'Wave goodbye', gesture: 'Wave hand side to side' },
    'bye': { emoji: '👋', description: 'Wave bye', gesture: 'Wave hand' },
    'thank you': { emoji: '🙏', description: 'Both palms together, move forward', gesture: 'Prayer hands forward' },
    'thanks': { emoji: '🙏', description: 'Touch lips then extend hand', gesture: 'Flat hand from lips' },
    'please': { emoji: '🤲', description: 'Flat hand on chest, circular motion', gesture: 'Palm circle on chest' },
    'sorry': { emoji: '✊', description: 'Fist on chest, circular motion', gesture: 'Fist circle on chest' },
    'yes': { emoji: '👍', description: 'Thumbs up or nod fist', gesture: 'Thumb up or fist nod' },
    'no': { emoji: '👎', description: 'Thumbs down or shake index and middle', gesture: 'Two fingers shake' },
    // Medical terms
    'help': { emoji: '🆘', description: 'One palm on back of other hand, raise both', gesture: 'Lift both hands' },
    'doctor': { emoji: '🏥', description: 'D handshape on wrist/pulse point', gesture: 'D-hand on wrist' },
    'nurse': { emoji: '💉', description: 'N handshape tapping shoulder', gesture: 'N-hand on shoulder' },
    'hospital': { emoji: '🏥', description: 'H handshape, draw cross on arm', gesture: 'Cross on upper arm' },
    'medicine': { emoji: '💊', description: 'Middle finger of bent hand taps palm', gesture: 'Bent finger tap palm' },
    'pain': { emoji: '🤕', description: 'Both index fingers point and twist toward each other', gesture: 'Index fingers twist' },
    'sick': { emoji: '🤒', description: 'Middle fingers touch forehead and stomach', gesture: 'Middle fingers to head and belly' },
    'emergency': { emoji: '🚨', description: 'E handshape, quick repeated motion', gesture: 'Urgent E-hand motion' },
    'water': { emoji: '💧', description: 'W handshape taps chin twice', gesture: 'W-hand on chin' },
    'food': { emoji: '🍽️', description: 'Flat hand pinched to mouth', gesture: 'Pinched hand to mouth' },
    'sleep': { emoji: '😴', description: 'Hand closes over face, downward', gesture: 'Hand closes over face' },
    'eat': { emoji: '🍽️', description: 'Pinched fingers to mouth, repeated', gesture: 'Pinch to mouth' },
    'drink': { emoji: '🥤', description: 'C handshape tipped to mouth', gesture: 'C-hand to mouth' },
    'bathroom': { emoji: '🚻', description: 'B handshape shake wrist', gesture: 'Shake B-hand' },
    'home': { emoji: '🏠', description: 'Pinched hand at mouth then cheek', gesture: 'Pinched hand mouth to cheek' },
    'family': { emoji: '👨‍👩‍👧‍👦', description: 'F handshapes make circle', gesture: 'F-hands circle outward' },
    'mother': { emoji: '👩', description: '5 handshape, thumb on chin', gesture: 'Open hand thumb on chin' },
    'father': { emoji: '👨', description: '5 handshape, thumb on forehead', gesture: 'Open hand thumb on forehead' },
    'child': { emoji: '👶', description: 'Flat hand pats downward', gesture: 'Pat downward' },
    // Numbers
    'one': { emoji: '☝️', description: 'Index finger up', gesture: '1 finger up' },
    'two': { emoji: '✌️', description: 'Index and middle finger up', gesture: '2 fingers up' },
    'three': { emoji: '🤟', description: 'Index, middle, ring fingers up', gesture: '3 fingers up' },
    'four': { emoji: '🖖', description: 'Four fingers up', gesture: '4 fingers up' },
    'five': { emoji: '✋', description: 'All fingers up', gesture: 'Open hand' },
    // Common phrases
    'i love you': { emoji: '🤟', description: 'ILY handshape - thumb, index, pinky extended', gesture: 'ILY hand sign' },
    'where': { emoji: '☝️', description: 'Index finger wags side to side', gesture: 'Index finger side to side' },
    'what': { emoji: '🤷', description: 'Hands spread open, shake slightly', gesture: 'Open shrug' },
    'when': { emoji: '⏰', description: 'Index circles then points down', gesture: 'Circle and point down' },
    'how': { emoji: '🤔', description: 'Bent hands back to back, roll forward', gesture: 'Rolling bent hands' },
    'name': { emoji: '✌️', description: 'H handshapes tap twice together', gesture: 'H-hands tap together' },
    'understand': { emoji: '💡', description: 'Index finger flicks up from temple', gesture: 'Flick finger from temple' },
    'good': { emoji: '👍', description: 'Flat hand from chin, forward and down', gesture: 'Hand from chin forward' },
    'bad': { emoji: '👎', description: 'Hand from chin, flicks down', gesture: 'Hand from chin flick down' },
    'hot': { emoji: '🔥', description: 'Claw hand at mouth, flick out', gesture: 'Claw hand outward' },
    'cold': { emoji: '🥶', description: 'Fists shaken near body', gesture: 'Shake fists near chest' },
    'big': { emoji: '🔺', description: 'Both hands spread apart', gesture: 'Hands move apart' },
    'small': { emoji: '🔻', description: 'Both hands close together', gesture: 'Hands close together' },
    'come': { emoji: '🫵', description: 'Index finger curls toward body', gesture: 'Beckoning index finger' },
    'go': { emoji: '👉', description: 'Index finger points and moves away', gesture: 'Point away' },
    'stop': { emoji: '✋', description: 'Open hand faces outward, abrupt', gesture: 'Stop palm outward' },
    'wait': { emoji: '⏳', description: 'Both hands open, wiggle fingers', gesture: 'Open hands wiggle' }
  },
  // Multilingual labels
  translations: {
    'hello': { ta: 'வணக்கம்', hi: 'नमस्ते', kn: 'ನಮಸ್ಕಾರ', te: 'నమస్కారం', ml: 'നമസ്കാരം', bn: 'নমস্কার', mr: 'नमस्कार', gu: 'નમસ્તે', pa: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ' },
    'thank you': { ta: 'நன்றி', hi: 'धन्यवाद', kn: 'ಧನ್ಯವಾದ', te: 'ధన్యవాదాలు', ml: 'നന്ദി', bn: 'ধন্যবাদ', mr: 'धन्यवाद', gu: 'આભાર', pa: 'ਧੰਨਵਾਦ' },
    'help': { ta: 'உதவி', hi: 'मदद', kn: 'ಸಹಾಯ', te: 'సహాయం', ml: 'സഹായം', bn: 'সাহায্য', mr: 'मदत', gu: 'મદદ', pa: 'ਮਦਦ' },
    'doctor': { ta: 'மருத்துவர்', hi: 'डॉक्टर', kn: 'ವೈದ್ಯ', te: 'డాక్టర్', ml: 'ഡോക്ടർ', bn: 'ডাক্তার', mr: 'डॉक्टर', gu: 'ડૉક્ટર', pa: 'ਡਾਕਟਰ' },
    'hospital': { ta: 'மருத்துவமனை', hi: 'अस्पताल', kn: 'ಆಸ್ಪತ್ರೆ', te: 'ఆసుపత్రి', ml: 'ആശുപത്രി', bn: 'হাসপাতাল', mr: 'रुग्णालय', gu: 'હોસ્પિટલ', pa: 'ਹਸਪਤਾਲ' },
    'medicine': { ta: 'மருந்து', hi: 'दवा', kn: 'ಔಷಧ', te: 'మందు', ml: 'മരുന്ന്', bn: 'ওষুধ', mr: 'औषध', gu: 'દવા', pa: 'ਦਵਾਈ' }
  }
};

// Get sign for word
router.get('/word/:word', (req, res) => {
  const word = req.params.word.toLowerCase();
  const lang = req.query.lang || 'en';
  
  if (signDictionary.words[word]) {
    const sign = signDictionary.words[word];
    const translation = signDictionary.translations[word];
    return res.json({ word, sign, translation: translation ? translation[lang] : null, found: true });
  }
  
  // Spell it out
  const letters = word.split('').map(l => ({ letter: l, emoji: signDictionary.alphabet[l] || '❓' }));
  res.json({ word, spelled: letters, found: false });
});

// Convert sentence to signs
router.post('/text-to-sign', (req, res) => {
  const { text, language } = req.body;
  if (!text) return res.status(400).json({ message: 'Text required' });
  
  const words = text.toLowerCase().split(/\s+/);
  const signs = words.map(word => {
    if (signDictionary.words[word]) {
      return { word, ...signDictionary.words[word], type: 'word' };
    }
    const letters = word.split('').map(l => ({ letter: l, emoji: signDictionary.alphabet[l] || '❓' }));
    return { word, spelled: letters, type: 'fingerspell' };
  });
  
  res.json({ text, signs, language });
});

// Get full dictionary
router.get('/dictionary', (req, res) => {
  res.json({ words: Object.keys(signDictionary.words), alphabet: signDictionary.alphabet });
});

module.exports = router;
