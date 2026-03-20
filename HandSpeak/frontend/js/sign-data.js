// HandSpeak AI — Sign Language Data
// Complete ISL-inspired dictionary with hand emoji representations

const SIGN_DATA = {
  alphabet: {
    'a': { emoji: '👊', desc: 'Closed fist, thumb side' },
    'b': { emoji: '✋', desc: 'Four fingers up, thumb tucked' },
    'c': { emoji: '🤏', desc: 'Curved C-shape hand' },
    'd': { emoji: '☝️', desc: 'Index finger up, others curl' },
    'e': { emoji: '🤞', desc: 'Fingers bent forward' },
    'f': { emoji: '👌', desc: 'OK sign - index and thumb touch' },
    'g': { emoji: '👈', desc: 'Index and thumb point sideways' },
    'h': { emoji: '👉', desc: 'Index and middle finger point' },
    'i': { emoji: '🤙', desc: 'Pinky up, others closed' },
    'j': { emoji: '🤙', desc: 'Pinky traces J in air' },
    'k': { emoji: '✌️', desc: 'Index and middle up, spread' },
    'l': { emoji: '🤟', desc: 'L-shape: thumb and index' },
    'm': { emoji: '✊', desc: 'Three fingers over thumb' },
    'n': { emoji: '✊', desc: 'Two fingers over thumb' },
    'o': { emoji: '👌', desc: 'All fingers form O-circle' },
    'p': { emoji: '👇', desc: 'K-hand pointing down' },
    'q': { emoji: '👇', desc: 'G-hand pointing down' },
    'r': { emoji: '🤞', desc: 'Crossed index and middle' },
    's': { emoji: '✊', desc: 'Fist with thumb over fingers' },
    't': { emoji: '👍', desc: 'Thumb between index and middle' },
    'u': { emoji: '✌️', desc: 'Index and middle up together' },
    'v': { emoji: '✌️', desc: 'V-sign, spread fingers' },
    'w': { emoji: '🤟', desc: 'Three fingers spread' },
    'x': { emoji: '☝️', desc: 'Index finger hooked' },
    'y': { emoji: '🤙', desc: 'Thumb and pinky extended' },
    'z': { emoji: '☝️', desc: 'Index traces Z in air' }
  },

  words: {
    // Greetings
    'hello': { emoji: '👋', leftHand: '🤚', rightHand: '👋', desc: 'Open hand wave', category: 'greetings', translations: { ta: 'வணக்கம்', hi: 'नमस्ते', te: 'నమస్కారం', kn: 'ನಮಸ್ಕಾರ', ml: 'നമസ്കാരം', bn: 'নমস্কার', mr: 'नमस्कार', gu: 'નમસ્તે', pa: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ' } },
    'hi': { emoji: '👋', leftHand: '🤚', rightHand: '👋', desc: 'Quick wave', category: 'greetings', translations: { ta: 'ஹாய்', hi: 'हाय' } },
    'goodbye': { emoji: '🫳', leftHand: '✋', rightHand: '🫳', desc: 'Wave hand side to side', category: 'greetings', translations: { ta: 'விடை', hi: 'अलविदा', te: 'వీడ్కోలు', kn: 'ವಿದಾಯ', ml: 'യാത്ര' } },
    'thank you': { emoji: '🙏', leftHand: '🙏', rightHand: '🙏', desc: 'Flat hand from chin forward', category: 'greetings', translations: { ta: 'நன்றி', hi: 'धन्यवाद', te: 'ధన్యవాదాలు', kn: 'ಧನ್ಯವಾದ', ml: 'നന്ദി', bn: 'ধন্যবাদ', mr: 'धन्यवाद', gu: 'આભાર', pa: 'ਧੰਨਵਾਦ' } },
    'please': { emoji: '🤲', leftHand: '🤲', rightHand: '🤲', desc: 'Flat hand circles on chest', category: 'greetings', translations: { ta: 'தயவுசெய்து', hi: 'कृपया', te: 'దయచేయి', kn: 'ದಯವಿಟ್ಟು' } },
    'sorry': { emoji: '✊', leftHand: '🤚', rightHand: '✊', desc: 'Fist circles on chest', category: 'greetings', translations: { ta: 'மன்னிக்கவும்', hi: 'माफ करें', te: 'క్షమించండి', kn: 'ಕ್ಷಮಿಸಿ', ml: 'ക്ഷമിക്കൂ' } },
    'yes': { emoji: '👍', leftHand: '🤚', rightHand: '👍', desc: 'Thumbs up or nodding fist', category: 'greetings', translations: { ta: 'ஆம்', hi: 'हाँ', te: 'అవును', kn: 'ಹೌದು', ml: 'അതെ', bn: 'হ্যাঁ', mr: 'हो', gu: 'હા', pa: 'ਹਾਂ' } },
    'no': { emoji: '👎', leftHand: '🤚', rightHand: '👎', desc: 'Index and middle finger shake', category: 'greetings', translations: { ta: 'இல்லை', hi: 'नहीं', te: 'లేదు', kn: 'ಇಲ್ಲ', ml: 'ഇല്ല', bn: 'না', mr: 'नाही', gu: 'ના', pa: 'ਨਹੀਂ' } },

    // Medical
    'help': { emoji: '🆘', leftHand: '🤲', rightHand: '👆', desc: 'One palm on back of other, raise', category: 'medical', translations: { ta: 'உதவி', hi: 'मदद', te: 'సహాయం', kn: 'ಸಹಾಯ', ml: 'സഹായം', bn: 'সাহায্য', mr: 'मदत', gu: 'મદદ', pa: 'ਮਦਦ' } },
    'doctor': { emoji: '👨‍⚕️', leftHand: '🤚', rightHand: '👈', desc: 'D-hand on wrist pulse point', category: 'medical', translations: { ta: 'மருத்துவர்', hi: 'डॉक्टर', te: 'డాక్టర్', kn: 'ವೈದ್ಯ', ml: 'ഡോക്ടർ', bn: 'ডাক্তার', mr: 'डॉक्टर', gu: 'ડૉક્ટર', pa: 'ਡਾਕਟਰ' } },
    'nurse': { emoji: '👩‍⚕️', leftHand: '🤚', rightHand: '✌️', desc: 'N-hand tapping shoulder', category: 'medical', translations: { ta: 'செவிலியர்', hi: 'नर्स', te: 'నర్సు', kn: 'ದಾದಿ', ml: 'നഴ്സ്' } },
    'hospital': { emoji: '🏥', leftHand: '✋', rightHand: '✋', desc: 'H-hand draw cross on upper arm', category: 'medical', translations: { ta: 'மருத்துவமனை', hi: 'अस्पताल', te: 'ఆసుపత్రి', kn: 'ಆಸ್ಪತ್ರೆ', ml: 'ആശുപത്രി', bn: 'হাসপাতাল', mr: 'रुग्णालय', gu: 'હોસ્પિટલ', pa: 'ਹਸਪਤਾਲ' } },
    'medicine': { emoji: '💊', leftHand: '🤚', rightHand: '🤏', desc: 'Middle finger taps palm', category: 'medical', translations: { ta: 'மருந்து', hi: 'दवा', te: 'మందు', kn: 'ಔಷಧ', ml: 'മരുന്ന്', bn: 'ওষুধ', mr: 'औषध', gu: 'દવા', pa: 'ਦਵਾਈ' } },
    'pain': { emoji: '🤕', leftHand: '☝️', rightHand: '☝️', desc: 'Both index fingers twist toward each other', category: 'medical', translations: { ta: 'வலி', hi: 'दर्द', te: 'నొప్పి', kn: 'ನೋವು', ml: 'വേദന' } },
    'sick': { emoji: '🤒', leftHand: '🖐️', rightHand: '🖐️', desc: 'Middle fingers touch forehead and belly', category: 'medical', translations: { ta: 'நோய்', hi: 'बीमार', te: 'అనారోగ్యం', kn: 'ಅನಾರೋಗ್ಯ', ml: 'അസുഖം' } },
    'emergency': { emoji: '🚨', leftHand: '✊', rightHand: '✊', desc: 'E-handshape, urgent repeated motion', category: 'medical', translations: { ta: 'அவசரம்', hi: 'आपातकाल', te: 'అత్యవసర', kn: 'ತುರ್ತು', ml: 'അടിയന്തിരം' } },
    'water': { emoji: '💧', leftHand: '🤚', rightHand: '🤟', desc: 'W-hand taps chin twice', category: 'medical', translations: { ta: 'தண்ணீர்', hi: 'पानी', te: 'నీరు', kn: 'ನೀರು', ml: 'വെള്ളം', bn: 'জল', mr: 'पाणी', gu: 'પાણી', pa: 'ਪਾਣੀ' } },
    'food': { emoji: '🍽️', leftHand: '🤚', rightHand: '🤌', desc: 'Pinched fingers to mouth', category: 'medical', translations: { ta: 'உணவு', hi: 'खाना', te: 'ఆహారం', kn: 'ಆಹಾರ', ml: 'ഭക്ഷണം' } },

    // Family
    'mother': { emoji: '👩', leftHand: '🤚', rightHand: '✋', desc: 'Open hand thumb on chin', category: 'family', translations: { ta: 'அம்மா', hi: 'माँ', te: 'అమ్మ', kn: 'ಅಮ್ಮ', ml: 'അമ്മ', bn: 'মা', mr: 'आई', gu: 'મા', pa: 'ਮਾਂ' } },
    'father': { emoji: '👨', leftHand: '🤚', rightHand: '✋', desc: 'Open hand thumb on forehead', category: 'family', translations: { ta: 'அப்பா', hi: 'पिता', te: 'నాన్న', kn: 'ಅಪ್ಪ', ml: 'അച്ഛൻ', bn: 'বাবা', mr: 'बाबा', gu: 'પિતા', pa: 'ਪਿਤਾ' } },
    'family': { emoji: '👨‍👩‍👧‍👦', leftHand: '🤟', rightHand: '🤟', desc: 'F-hands circle outward', category: 'family', translations: { ta: 'குடும்பம்', hi: 'परिवार', te: 'కుటుంబం', kn: 'ಕುಟುಂಬ', ml: 'കുടുംബം', bn: 'পরিবার', mr: 'कुटुंब', gu: 'કુટુંબ', pa: 'ਪਰਿਵਾਰ' } },
    'child': { emoji: '👶', leftHand: '🤚', rightHand: '🤚', desc: 'Flat hand pats downward', category: 'family', translations: { ta: 'குழந்தை', hi: 'बच्चा', te: 'పిల్లలు', kn: 'ಮಗು', ml: 'കുട്ടി' } },
    'home': { emoji: '🏠', leftHand: '🤚', rightHand: '🤌', desc: 'Pinched hand from mouth to cheek', category: 'family', translations: { ta: 'வீடு', hi: 'घर', te: 'ఇల్లు', kn: 'ಮನೆ', ml: 'വീട്', bn: 'বাড়ি', mr: 'घर', gu: 'ઘર', pa: 'ਘਰ' } },

    // Numbers
    'one': { emoji: '☝️', leftHand: '🤚', rightHand: '☝️', desc: 'Index finger pointing up', category: 'numbers', translations: { ta: 'ஒன்று', hi: 'एक', te: 'ఒకటి', kn: 'ಒಂದು', ml: 'ഒന്ന്' } },
    'two': { emoji: '✌️', leftHand: '🤚', rightHand: '✌️', desc: 'Index and middle fingers up', category: 'numbers', translations: { ta: 'இரண்டு', hi: 'दो', te: 'రెండు', kn: 'ಎರಡು', ml: 'രണ്ട്' } },
    'three': { emoji: '🤟', leftHand: '🤚', rightHand: '🤟', desc: 'Three fingers extended', category: 'numbers', translations: { ta: 'மூன்று', hi: 'तीन', te: 'మూడు', kn: 'ಮೂರು', ml: 'മൂന്ന്' } },
    'four': { emoji: '🖖', leftHand: '🤚', rightHand: '🖖', desc: 'Four fingers up', category: 'numbers', translations: { ta: 'நான்கு', hi: 'चार', te: 'నాలుగు', kn: 'ನಾಲ್ಕು', ml: 'നാല്' } },
    'five': { emoji: '✋', leftHand: '✋', rightHand: '✋', desc: 'All five fingers open', category: 'numbers', translations: { ta: 'ஐந்து', hi: 'पाँच', te: 'ఐదు', kn: 'ಐದು', ml: 'അഞ്ച്' } },

    // General
    'i love you': { emoji: '🤟', leftHand: '🤚', rightHand: '🤟', desc: 'ILY: thumb, index, pinky extended', category: 'greetings', translations: { ta: 'நான் உன்னை நேசிக்கிறேன்', hi: 'मैं तुमसे प्यार करता हूँ', te: 'నేను నిన్ను ప్రేమిస్తున్నాను', kn: 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೇಮಿಸುತ್ತೇನೆ', ml: 'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു' } },
    'good': { emoji: '👍', leftHand: '🤚', rightHand: '👍', desc: 'Flat hand from chin, forward', category: 'greetings', translations: { ta: 'நல்லது', hi: 'अच्छा', te: 'మంచిది', kn: 'ಒಳ್ಳೆಯದು', ml: 'നല്ലത്' } },
    'bad': { emoji: '👎', leftHand: '🤚', rightHand: '👎', desc: 'Hand from chin flicks down', category: 'greetings', translations: { ta: 'கெட்டது', hi: 'बुरा', te: 'చెడు', kn: 'ಕೆಟ್ಟದ್ದು', ml: 'മോശം' } },
    'understand': { emoji: '💡', leftHand: '🤚', rightHand: '☝️', desc: 'Index finger flicks up from temple', category: 'greetings', translations: { ta: 'புரிகிறது', hi: 'समझ', te: 'అర్థమైంది', kn: 'ಅರ್ಥವಾಯಿತು', ml: 'മനസ്സിലായി' } },
    'name': { emoji: '✌️', leftHand: '✌️', rightHand: '✌️', desc: 'H-hands tap together twice', category: 'greetings', translations: { ta: 'பெயர்', hi: 'नाम', te: 'పేరు', kn: 'ಹೆಸರು', ml: 'പേര്' } },
    'stop': { emoji: '✋', leftHand: '🤚', rightHand: '✋', desc: 'Open palm faces outward abruptly', category: 'greetings', translations: { ta: 'நிறுத்து', hi: 'रुको', te: 'ఆపు', kn: 'ನಿಲ್ಲಿ', ml: 'നിർത്തൂ' } },
    'come': { emoji: '🫵', leftHand: '🤚', rightHand: '🫵', desc: 'Index finger beckons toward body', category: 'greetings', translations: { ta: 'வா', hi: 'आओ', te: 'రా', kn: 'ಬಾ', ml: 'വരൂ' } },
    'go': { emoji: '👉', leftHand: '🤚', rightHand: '👉', desc: 'Index finger points away', category: 'greetings', translations: { ta: 'போ', hi: 'जाओ', te: 'వెళ్ళు', kn: 'ಹೋಗು', ml: 'പോകൂ' } },
    'sleep': { emoji: '😴', leftHand: '🤚', rightHand: '🤚', desc: 'Hand closes over face downward', category: 'medical', translations: { ta: 'தூக்கம்', hi: 'नींद', te: 'నిద్ర', kn: 'ನಿದ್ರೆ', ml: 'ഉറക്കം' } },
    'eat': { emoji: '🍽️', leftHand: '🤚', rightHand: '🤌', desc: 'Pinched fingers to mouth repeatedly', category: 'medical', translations: { ta: 'சாப்பிடு', hi: 'खाना', te: 'తినడం', kn: 'ತಿನ್ನು', ml: 'കഴിക്കൂ' } },
    'drink': { emoji: '🥤', leftHand: '🤚', rightHand: '🤙', desc: 'C-hand tips to mouth', category: 'medical', translations: { ta: 'குடி', hi: 'पीना', te: 'తాగు', kn: 'ಕುಡಿ', ml: 'കുടിക്കൂ' } },
  },

  // Language display names
  langNames: {
    en: 'English', ta: 'Tamil', hi: 'Hindi', te: 'Telugu',
    kn: 'Kannada', ml: 'Malayalam', bn: 'Bengali',
    mr: 'Marathi', gu: 'Gujarati', pa: 'Punjabi', ur: 'Urdu', or: 'Odia'
  },

  // Get word sign
  getSign(word, lang) {
    const w = word.toLowerCase().trim();
    if (this.words[w]) {
      const s = this.words[w];
      const translation = lang && lang !== 'en' && s.translations && s.translations[lang] ? s.translations[lang] : null;
      return { word, ...s, translation, found: true };
    }
    // Try phrase matching
    for (const [key, val] of Object.entries(this.words)) {
      if (key.includes(w) || w.includes(key)) {
        return { word, ...val, translation: null, found: true };
      }
    }
    return { word, found: false };
  },

  // Convert full sentence to sign sequence
  sentenceToSigns(text, lang) {
    const words = text.toLowerCase().trim().split(/\s+/);
    return words.map(w => {
      const sign = this.getSign(w, lang);
      if (sign.found) return sign;
      // Fingerspell
      const letters = w.split('').map(l => ({ letter: l, emoji: this.alphabet[l] ? this.alphabet[l].emoji : '❓' }));
      return { word: w, spelled: letters, type: 'fingerspell', found: false };
    });
  }
};
