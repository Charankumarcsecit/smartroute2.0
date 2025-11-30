// 22 Indian Languages Support for Voice Assistant
export interface Language {
  code: string;
  name: string;
  nativeName: string;
  voiceCode: string; // For Text-to-Speech
  region: string[];
  speakers: number; // in millions
}

export const indianLanguages: Language[] = [
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", voiceCode: "hi-IN", region: ["North India", "Central India"], speakers: 600 },
  { code: "en", name: "English", nativeName: "English", voiceCode: "en-IN", region: ["All India"], speakers: 125 },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", voiceCode: "bn-IN", region: ["West Bengal", "Tripura", "Assam"], speakers: 100 },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", voiceCode: "te-IN", region: ["Telangana", "Andhra Pradesh"], speakers: 95 },
  { code: "mr", name: "Marathi", nativeName: "मराठी", voiceCode: "mr-IN", region: ["Maharashtra", "Goa"], speakers: 90 },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", voiceCode: "ta-IN", region: ["Tamil Nadu", "Puducherry"], speakers: 80 },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", voiceCode: "gu-IN", region: ["Gujarat"], speakers: 60 },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", voiceCode: "kn-IN", region: ["Karnataka"], speakers: 55 },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", voiceCode: "ml-IN", region: ["Kerala", "Lakshadweep"], speakers: 38 },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", voiceCode: "or-IN", region: ["Odisha"], speakers: 38 },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", voiceCode: "pa-IN", region: ["Punjab", "Haryana"], speakers: 35 },
  { code: "as", name: "Assamese", nativeName: "অসমীয়া", voiceCode: "as-IN", region: ["Assam"], speakers: 15 },
  { code: "ur", name: "Urdu", nativeName: "اردو", voiceCode: "ur-IN", region: ["All India"], speakers: 70 },
  { code: "ks", name: "Kashmiri", nativeName: "कॉशुर", voiceCode: "hi-IN", region: ["Jammu & Kashmir"], speakers: 7 },
  { code: "sd", name: "Sindhi", nativeName: "سنڌي", voiceCode: "hi-IN", region: ["Gujarat", "Rajasthan"], speakers: 3 },
  { code: "sa", name: "Sanskrit", nativeName: "संस्कृत", voiceCode: "hi-IN", region: ["All India"], speakers: 0.025 },
  { code: "ne", name: "Nepali", nativeName: "नेपाली", voiceCode: "ne-NP", region: ["Sikkim", "West Bengal"], speakers: 3 },
  { code: "kok", name: "Konkani", nativeName: "कोंकणी", voiceCode: "hi-IN", region: ["Goa", "Karnataka"], speakers: 2.5 },
  { code: "mni", name: "Manipuri", nativeName: "মৈতৈলোন্", voiceCode: "bn-IN", region: ["Manipur"], speakers: 1.8 },
  { code: "doi", name: "Dogri", nativeName: "डोगरी", voiceCode: "hi-IN", region: ["Jammu & Kashmir"], speakers: 2 },
  { code: "mai", name: "Maithili", nativeName: "मैथिली", voiceCode: "hi-IN", region: ["Bihar"], speakers: 13 },
  { code: "sat", name: "Santali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", voiceCode: "hi-IN", region: ["Jharkhand", "West Bengal"], speakers: 7 }
];

// Common voice commands in multiple languages
export interface VoiceCommand {
  command: string;
  translations: Record<string, string>;
  action: string;
}

export const voiceCommands: VoiceCommand[] = [
  {
    command: "find_petrol_pump",
    translations: {
      en: "Find petrol pump near me",
      hi: "मेरे पास पेट्रोल पंप खोजें",
      ta: "என் அருகில் பெட்ரோல் பம்ப் கண்டுபிடி",
      te: "నా దగ్గర పెట్రోల్ పంప్ కనుగొనండి",
      bn: "আমার কাছে পেট্রোল পাম্প খুঁজুন",
      mr: "माझ्या जवळ पेट्रोल पंप शोधा",
      gu: "મારી નજીક પેટ્રોલ પંપ શોધો",
      kn: "ನನ್ನ ಹತ್ತಿರ ಪೆಟ್ರೋಲ್ ಪಂಪ್ ಹುಡುಕಿ",
      ml: "എന്റെ അടുത്ത് പെട്രോൾ പമ്പ് കണ്ടെത്തുക",
      pa: "ਮੇਰੇ ਨੇੜੇ ਪੈਟਰੋਲ ਪੰਪ ਲੱਭੋ",
      ur: "میرے قریب پیٹرول پمپ تلاش کریں"
    },
    action: "FIND_PETROL"
  },
  {
    command: "find_hospital",
    translations: {
      en: "Find hospital near me",
      hi: "मेरे पास अस्पताल खोजें",
      ta: "என் அருகில் மருத்துவமனை கண்டுபிடி",
      te: "నా దగ్గర ఆసుపత్రి కనుగొనండి",
      bn: "আমার কাছে হাসপাতাল খুঁজুন",
      mr: "माझ्या जवळ रुग्णालय शोधा",
      gu: "મારી નજીક હોસ્પિટલ શોધો",
      kn: "ನನ್ನ ಹತ್ತಿರ ಆಸ್ಪತ್ರೆ ಹುಡುಕಿ",
      ml: "എന്റെ അടുത്ത് ആശുപത്രി കണ്ടെത്തുക",
      pa: "ਮੇਰੇ ਨੇੜੇ ਹਸਪਤਾਲ ਲੱਭੋ",
      ur: "میرے قریب ہسپتال تلاش کریں"
    },
    action: "FIND_HOSPITAL"
  },
  {
    command: "emergency_help",
    translations: {
      en: "Emergency! I need help",
      hi: "आपातकाल! मुझे मदद चाहिए",
      ta: "அவசரம்! எனக்கு உதவி தேவை",
      te: "అత్యవసరం! నాకు సహాయం కావాలి",
      bn: "জরুরি! আমার সাহায্য দরকার",
      mr: "आणीबाणी! मला मदत हवी",
      gu: "કટોકટી! મને મદદ જોઈએ છે",
      kn: "ತುರ್ತು! ನನಗೆ ಸಹಾಯ ಬೇಕು",
      ml: "അടിയന്തിരം! എനിക്ക് സഹായം വേണം",
      pa: "ਐਮਰਜੈਂਸੀ! ਮੈਨੂੰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ",
      ur: "ایمرجنسی! مجھے مدد چاہیے"
    },
    action: "EMERGENCY_SOS"
  },
  {
    command: "navigate_to",
    translations: {
      en: "Navigate to",
      hi: "नेविगेट करें",
      ta: "வழி காட்டு",
      te: "నావిగేట్ చేయండి",
      bn: "নেভিগেট করুন",
      mr: "मार्गदर्शन करा",
      gu: "માર્ગદર્શન આપો",
      kn: "ದಾರಿ ತೋರಿಸು",
      ml: "വഴി കാണിക്കുക",
      pa: "ਰਸਤਾ ਦਿਖਾਓ",
      ur: "راستہ دکھائیں"
    },
    action: "NAVIGATE"
  },
  {
    command: "traffic_update",
    translations: {
      en: "Traffic update on my route",
      hi: "मेरे रास्ते पर ट्रैफिक अपडेट",
      ta: "என் வழியில் போக்குவரத்து புதுப்பிப்பு",
      te: "నా మార్గంలో ట్రాఫిక్ నవీకరణ",
      bn: "আমার রাস্তায় ট্রাফিক আপডেট",
      mr: "माझ्या मार्गावर रहदारी अद्यतन",
      gu: "મારા માર્ગ પર ટ્રાફિક અપડેટ",
      kn: "ನನ್ನ ಮಾರ್ಗದಲ್ಲಿ ಟ್ರಾಫಿಕ್ ನವೀಕರಣ",
      ml: "എന്റെ വഴിയിൽ ട്രാഫിക് അപ്ഡേറ്റ്",
      pa: "ਮੇਰੇ ਰਸਤੇ 'ਤੇ ਟ੍ਰੈਫਿਕ ਅਪਡੇਟ",
      ur: "میرے راستے پر ٹریفک اپ ڈیٹ"
    },
    action: "TRAFFIC_UPDATE"
  },
  {
    command: "find_restaurant",
    translations: {
      en: "Find restaurant near me",
      hi: "मेरे पास रेस्टोरेंट खोजें",
      ta: "என் அருகில் உணவகம் கண்டுபிடி",
      te: "నా దగ్గర రెస్టారెంట్ కనుగొనండి",
      bn: "আমার কাছে রেস্তোরাঁ খুঁজুন",
      mr: "माझ्या जवळ रेस्टॉरंट शोधा",
      gu: "મારી નજીક રેસ્ટોરન્ટ શોધો",
      kn: "ನನ್ನ ಹತ್ತಿರ ರೆಸ್ಟೋರೆಂಟ್ ಹುಡುಕಿ",
      ml: "എന്റെ അടുത്ത് റെസ്റ്റോറന്റ് കണ്ടെത്തുക",
      pa: "ਮੇਰੇ ਨੇੜੇ ਰੈਸਟੋਰੈਂਟ ਲੱਭੋ",
      ur: "میرے قریب ریسٹورنٹ تلاش کریں"
    },
    action: "FIND_RESTAURANT"
  },
  {
    command: "weather_update",
    translations: {
      en: "What is the weather like",
      hi: "मौसम कैसा है",
      ta: "வானிலை எப்படி இருக்கிறது",
      te: "వాతావరణం ఎలా ఉంది",
      bn: "আবহাওয়া কেমন",
      mr: "हवामान कसे आहे",
      gu: "હવામાન કેવું છે",
      kn: "ಹವಾಮಾನ ಹೇಗಿದೆ",
      ml: "കാലാവസ്ഥ എങ്ങനെയാണ്",
      pa: "ਮੌਸਮ ਕਿਹੋ ਜਿਹਾ ਹੈ",
      ur: "موسم کیسا ہے"
    },
    action: "WEATHER_UPDATE"
  }
];

// Common travel phrases in multiple languages
export const travelPhrases = {
  greetings: {
    en: "Hello, how can I help you?",
    hi: "नमस्ते, मैं आपकी कैसे मदद कर सकता हूं?",
    ta: "வணக்கம், நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
    te: "నమస్కారం, నేను మీకు ఎలా సహాయం చేయగలను?",
    bn: "নমস্কার, আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    mr: "नमस्कार, मी तुम्हाला कशी मदत करू शकतो?",
    gu: "નમસ્તે, હું તમને કેવી રીતે મદદ કરી શકું?",
    kn: "ನಮಸ್ಕಾರ, ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    ml: "നമസ്കാരം, ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും?",
    pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
    ur: "السلام علیکم، میں آپ کی کیسے مدد کر سکتا ہوں؟"
  },
  routeStarted: {
    en: "Your journey has started. Drive safely!",
    hi: "आपकी यात्रा शुरू हो गई है। सुरक्षित ड्राइव करें!",
    ta: "உங்கள் பயணம் தொடங்கிவிட்டது. பாதுகாப்பாக ஓட்டுங்கள்!",
    te: "మీ ప్రయాణం ప్రారంభమైంది. సురక్షితంగా డ్రైవ్ చేయండి!",
    bn: "আপনার যাত্রা শুরু হয়েছে। নিরাপদে ড্রাইভ করুন!",
    mr: "तुमचा प्रवास सुरू झाला आहे। सुरक्षितपणे वाहन चालवा!",
    gu: "તમારી મુસાફરી શરૂ થઈ છે. સુરક્ષિત ડ્રાઈવ કરો!",
    kn: "ನಿಮ್ಮ ಪ್ರಯಾಣ ಪ್ರಾರಂಭವಾಗಿದೆ. ಸುರಕ್ಷಿತವಾಗಿ ಚಾಲನೆ ಮಾಡಿ!",
    ml: "നിങ്ങളുടെ യാത്ര ആരംഭിച്ചു. സുരക്ഷിതമായി ഡ്രൈവ് ചെയ്യുക!",
    pa: "ਤੁਹਾਡੀ ਯਾਤਰਾ ਸ਼ੁਰੂ ਹੋ ਗਈ ਹੈ। ਸੁਰੱਖਿਅਤ ਡਰਾਈਵ ਕਰੋ!",
    ur: "آپ کا سفر شروع ہو گیا ہے۔ محفوظ ڈرائیو کریں!"
  },
  trafficAhead: {
    en: "Heavy traffic ahead. Consider alternate route.",
    hi: "आगे भारी ट्रैफिक है। वैकल्पिक मार्ग पर विचार करें।",
    ta: "முன்னால் அதிக போக்குவரத்து. மாற்று வழியை பரிசீலிக்கவும்.",
    te: "ముందు భారీ ట్రాఫిక్. ప్రత్యామ్నాయ మార్గాన్ని పరిగణించండి.",
    bn: "সামনে ভারী ট্রাফিক। বিকল্প রুট বিবেচনা করুন।",
    mr: "पुढे जास्त रहदारी. पर्यायी मार्ग विचारात घ्या।",
    gu: "આગળ ભારે ટ્રાફિક છે. વૈકલ્પિક માર્ગ ધ્યાનમાં લો.",
    kn: "ಮುಂದೆ ಭಾರೀ ಟ್ರಾಫಿಕ್. ಪರ್ಯಾಯ ಮಾರ್ಗವನ್ನು ಪರಿಗಣಿಸಿ.",
    ml: "മുന്നിൽ കനത്ത ഗതാഗതം. ഇതര റൂട്ട് പരിഗണിക്കുക.",
    pa: "ਅੱਗੇ ਭਾਰੀ ਟ੍ਰੈਫਿਕ। ਵਿਕਲਪਿਕ ਰਸਤਾ ਸੋਚੋ।",
    ur: "آگے بھاری ٹریفک۔ متبادل راستہ پر غور کریں۔"
  }
};
