import { AiExplanationPayload } from '../types';

export interface SupportedLanguageInfo {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  script: string;
}

export const SUPPORTED_LANGUAGES: SupportedLanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', script: 'Latin' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', script: 'Kannada' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', script: 'Devanagari' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', script: 'Telugu' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', script: 'Tamil' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', script: 'Malayalam' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳', script: 'Devanagari' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳', script: 'Bengali' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', script: 'Gujarati' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', script: 'Gurmukhi' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', script: 'Latin' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', script: 'Latin' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', script: 'Latin' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', script: 'Japanese' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', script: 'Hangul' },
  { code: 'zh', name: 'Chinese', nativeName: '中文 (简体)', flag: '🇨🇳', script: 'Simplified Chinese' }
];

export const PRECOMPUTED_EXPLANATIONS: Record<string, Record<string, AiExplanationPayload>> = {
  'c01-what-is-genai': {
    'kn': {
      language: 'kn',
      languageName: 'ಕನ್ನಡ',
      conceptName: 'ಜನರೇಟಿವ್ AI ಎಂದರೇನು? (Generative AI)',
      simpleExplanation: 'ಜನರೇಟಿವ್ AI (Generative AI) ಎಂಬುದು ಕಂಪ್ಯೂಟರ್‌ಗಳಿಗೆ ಮನುಷ್ಯರಂತೆ ಹೊಸ ಪಠ್ಯ (Text), ಚಿತ್ರಗಳು (Images), ಕೋಡ್ ಮತ್ತು ಧ್ವನಿಯನ್ನು ತಾವಾಗಿಯೇ ರಚಿಸಲು ಕಲಿಸುವ ಆಧುನಿಕ ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ತಂತ್ರಜ್ಞಾನವಾಗಿದೆ. ಹಳೆಯ AI ಕೇವಲ ಡೇಟಾವನ್ನು ವಿಂಗಡಿಸುತ್ತಿತ್ತು (Classification), ಆದರೆ GenAI ಹೊಸ ಆಲೋಚನೆಗಳನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ!',
      analogyOrExample: 'ಉದಾಹರಣೆ: ಒಬ್ಬ ಕಲಾವಿದ ಅಥವಾ ಲೇಖಕನಿಗೆ ಲಕ್ಷಾಂತರ ಪುಸ್ತಕಗಳು ಮತ್ತು ಚಿತ್ರಗಳನ್ನು ತೋರಿಸಿ ತರಬೇತಿ ನೀಡಿದಂತೆ. ನಂತರ ನೀವು "ಸೂರ್ಯಾಸ್ತದ ಕವನ ಬರೆ" ಎಂದಾಗ, ಆತ ತನ್ನದೇ ಆದ ಹೊಸ ಸುಂದರ ಕವನವನ್ನು ಸೃಷ್ಟಿಸುತ್ತಾನೆ.',
      keyTechnicalTerms: [
        { term: 'Probability Distribution P(X)', explanation: 'ಡೇಟಾದಲ್ಲಿ ಪದಗಳು ಅಥವಾ ಪಿಕ್ಸೆಲ್‌ಗಳು ಹೇಗೆ ಒಟ್ಟಿಗೆ ಬರುತ್ತವೆ ಎಂಬುದರ ಗಣಿತೀಯ ಸಂಭವನೀಯತೆ.' },
        { term: 'Foundation Model', explanation: 'ಬೃಹತ್ ಡೇಟಾದ ಮೇಲೆ ಮೊದಲೇ ತರಬೇತಿ ಪಡೆದ ಮಾಸ್ಟರ್ AI ಮಾದರಿ (ಉದಾ: GPT, Gemini, Claude).' },
        { term: 'Inference', explanation: 'AI ತರಬೇತಿಯ ನಂತರ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ನೈಜ ಸಮಯದಲ್ಲಿ ಉತ್ತರ ರಚಿಸುವ ಪ್ರಕ್ರಿಯೆ.' }
      ],
      summary: 'ಜನರೇಟಿವ್ AI ಕೇವಲ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕುವುದಿಲ್ಲ, ಅದು ಡೇಟಾದ ಮಾದರಿಯನ್ನು ಕಲಿತು ಹೊಚ್ಚಹೊಸ ವಿಷಯಗಳನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ.',
      quickCheckQuestion: {
        question: 'ಜನರೇಟಿವ್ AI ನ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?',
        options: ['ಕೇವಲ ಹಳೆಯ ಫೈಲ್‌ಗಳನ್ನು ಅಳಿಸುವುದು', 'ಹೊಸ ಪಠ್ಯ, ಚಿತ್ರ ಅಥವಾ ಕೋಡ್ ಅನ್ನು ಸೃಷ್ಟಿಸುವುದು', 'ಕಂಪ್ಯೂಟರ್ ಹಾರ್ಡ್‌ವೇರ್ ಅನ್ನು ತಣ್ಣಗಾಗಿಸುವುದು', 'ಕೇವಲ ಇಮೇಲ್ ವಿಳಾಸಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡುವುದು'],
        correctIndex: 1,
        explanation: 'ಜನರೇಟಿವ್ AI ಹೊಸ ಮೂಲ ವಿಷಯಗಳನ್ನು (Text, Images, Code) ಸೃಷ್ಟಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.'
      }
    },
    'hi': {
      language: 'hi',
      languageName: 'हिन्दी',
      conceptName: 'जेनेरेटिव AI क्या है? (What is Generative AI?)',
      simpleExplanation: 'जेनेरेटिव AI (Generative AI) आर्टिफिशियल इंटेलिजेंस की वह शाखा है जो विशाल डेटा से सीखकर बिल्कुल नया टेक्स्ट, इमेज, वीडियो, कोड और ऑडियो बना सकती है। यह केवल डेटा को पहचानती नहीं, बल्कि नया कंटेंट बनाती है।',
      analogyOrExample: 'जैसे एक कुशल शेफ लाखों रेसिपी सीखकर आपके स्वादानुसार एक बिल्कुल नई और स्वादिष्ट डिश तैयार करता है, वैसे ही GenAI नया ज्ञान सृजित करता है।',
      keyTechnicalTerms: [
        { term: 'Foundation Model', explanation: 'विशाल डेटा पर पहले से ट्रेंड किया गया शक्तिशाली बेस मॉडल।' },
        { term: 'Inference', explanation: 'मॉडल द्वारा सवाल का लाइव उत्तर जनरेट करने की प्रक्रिया।' },
        { term: 'Generative vs Discriminative', explanation: 'पहचानने (क्लासिफाई करने) के बजाय नया कंटेंट बनाना।' }
      ],
      summary: 'GenAI का उद्देश्य केवल डेटा का विश्लेषण करना नहीं, बल्कि इंसानों की तरह नया ज्ञान और रचनात्मक सामग्री तैयार करना है।',
      quickCheckQuestion: {
        question: 'जेनेरेटिव AI और ट्रेडिशनल AI में क्या मुख्य अंतर है?',
        options: ['GenAI नया कंटेंट जनरेट करता है जबकि ट्रेडिशनल AI केवल डेटा क्लासिफाई या प्रेडिक्ट करता है', 'GenAI में कंप्यूटर की जरूरत नहीं होती', 'ट्रेडिशनल AI केवल 2026 में बना है', 'कोई अंतर नहीं है'],
        correctIndex: 0,
        explanation: 'GenAI P(X) डेटा डिस्ट्रीब्यूशन सीखकर नया कंटेंट जनरेट करता है।'
      }
    },
    'te': {
      language: 'te',
      languageName: 'తెలుగు',
      conceptName: 'జనరేటివ్ AI అంటే ఏమిటి? (Generative AI)',
      simpleExplanation: 'జనరేటివ్ AI అనేది కొత్త టెక్స్ట్, ఇమేజ్, కోడ్ మరియు ఆడియోను సొంతంగా సృష్టించగల సరికొత్త AI సాంకేతికత. పాత AI కేవలం సమాచారాన్ని గుర్తించేది, కానీ GenAI కొత్త సమాచారాన్ని ఉత్పత్తి చేస్తుంది.',
      analogyOrExample: 'ఉదాహరణకు: వేలాది పుస్తకాలు చదివిన రచయిత మీకోసం సరికొత్త కథను రాసినట్లుగా AI స్పందిస్తుంది.',
      keyTechnicalTerms: [
        { term: 'Foundation Model', explanation: 'భారీ డేటాతో ముందే శిక్షణ పొందిన ప్రధాన AI మోడల్.' },
        { term: 'Prompt', explanation: 'మనం AI కి ఇచ్చే సూచన లేదా ప్రశ్న.' }
      ],
      summary: 'GenAI కేవలం ప్రశ్నలకు సమాధానం ఇవ్వడమే కాకుండా, సృజనాత్మక కంటెంట్‌ను తయారు చేస్తుంది.',
      quickCheckQuestion: {
        question: 'జనరేటివ్ AI ఏమి చేస్తుంది?',
        options: ['కొత్త విషయాలను సృష్టిస్తుంది', 'కేవలం కంప్యూటర్‌ను రీస్టార్ట్ చేస్తుంది', 'ఏమీ చేయదు', 'బ్యాటరీని చార్జ్ చేస్తుంది'],
        correctIndex: 0,
        explanation: 'GenAI టెక్స్ట్, కోడ్ మరియు ఇమేజ్‌లను సృష్టిస్తుంది.'
      }
    },
    'ta': {
      language: 'ta',
      languageName: 'தமிழ்',
      conceptName: 'ஜெனரேட்டிவ் AI என்றால் என்ன? (Generative AI)',
      simpleExplanation: 'ஜெனரேட்டிவ் AI (Generative AI) என்பது புதிய உரை (Text), படங்கள் (Images), மற்றும் நிரலாக்கக் குறியீடுகளைத் (Code) தானாக உருவாக்கும் அதிநவீன செயற்கை நுண்ணறிவு தொழில்நுட்பமாகும்.',
      analogyOrExample: 'ஒரு கவிஞர் பல்லாயிரக்கணக்கான கவிதைகளைப் படித்துவிட்டு, உங்களுக்காக ஒரு புதிய கவிதையை இயற்றுவது போன்றது.',
      keyTechnicalTerms: [
        { term: 'Foundation Model', explanation: 'அடிப்படைக் கட்டமைப்பில் பயிற்சி பெற்ற பிரம்மாண்ட AI மாதிரி.' },
        { term: 'Prompt', explanation: 'AI-க்கு நாம் தரும் கட்டளை அல்லது கேள்வி.' }
      ],
      summary: 'GenAI புதிய படைப்புகளை உருவாக்கும் ஆற்றல் கொண்டது.',
      quickCheckQuestion: {
        question: 'GenAI-யின் முக்கிய பயன்பாடு என்ன?',
        options: ['புதிய உரை மற்றும் படங்களை உருவாக்குதல்', 'மின்சாரத்தை சேமிப்பது', 'மவுஸை இயக்குவது', 'பழைய கோப்புகளை மட்டும் அழிப்பது'],
        correctIndex: 0,
        explanation: 'GenAI புதிய படைப்பாற்றல் உள்ளடக்கங்களை உருவாக்குகிறது.'
      }
    },
    'es': {
      language: 'es',
      languageName: 'Español',
      conceptName: '¿Qué es la Inteligencia Artificial Generativa?',
      simpleExplanation: 'La IA Generativa es una rama del aprendizaje profundo capaz de sintetizar texto, imágenes, audio, código y video completamente nuevos aprendiendo la distribución de probabilidad subyacente de conjuntos de datos masivos.',
      analogyOrExample: 'Como un chef maestro que, tras probar millones de recetas, inventa un plato exclusivo y delicioso según tus preferencias exactas.',
      keyTechnicalTerms: [
        { term: 'Modelo Fundacional (Foundation Model)', explanation: 'Modelo masivo preentrenado adaptable a múltiples tareas downstream.' },
        { term: 'Inferencia (Inference)', explanation: 'Ejecución en tiempo real para generar la respuesta al prompt del usuario.' }
      ],
      summary: 'GenAI no solo analiza datos; crea contenido original e interactúa de manera conversacional.',
      quickCheckQuestion: {
        question: '¿Cuál es la función principal de la IA Generativa?',
        options: ['Crear nuevo contenido original (texto, imagen, código)', 'Solo formatear discos duros', 'Predecir exclusivamente el clima', 'Reducir el tamaño de la pantalla'],
        correctIndex: 0,
        explanation: 'GenAI modela P(X) para sintetizar muestras originales y realistas.'
      }
    }
  },
  'c04-transformers-self-attention': {
    'kn': {
      language: 'kn',
      languageName: 'ಕನ್ನಡ',
      conceptName: 'ಸೆಲ್ಫ್ ಅಟೆನ್ಶನ್ ಮತ್ತು ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ಸ್ (Self-Attention & Transformers)',
      simpleExplanation: 'ಸೆಲ್ಫ್ ಅಟೆನ್ಶನ್ (Self-Attention) ಎಂಬುದು ಒಂದು ವಾಕ್ಯದಲ್ಲಿರುವ ಪ್ರತಿಯೊಂದು ಪದವು ಇತರ ಎಲ್ಲಾ ಪದಗಳೊಂದಿಗೆ ಹೇಗೆ ಸಂಬಂಧಿಸಿದೆ ಎಂಬುದನ್ನು ಏಕಕಾಲದಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ ಸೂಪರ್ ಪವರ್ ಗಣಿತ ವಿಧಾನವಾಗಿದೆ. ಉದಾಹರಣೆಗೆ: "ನಾಯಿ ರಸ್ತೆಯನ್ನು ದಾಟಲಿಲ್ಲ ಏಕೆಂದರೆ ಅದು ತುಂಬಾ ದಣಿದಿತ್ತು" - ಇಲ್ಲಿ "ಅದು" ಯಾರನ್ನು ಸೂಚಿಸುತ್ತದೆ? ಅಟೆನ್ಶನ್ ತಂತ್ರಜ್ಞಾನವು "ಅದು" ಎಂಬುದು "ನಾಯಿ"ಯನ್ನು ಸೂಚಿಸುತ್ತದೆ ಎಂದು ಗುರುತಿಸುತ್ತದೆ!',
      analogyOrExample: 'ಉದಾಹರಣೆ: ಒಂದು ಕೋಣೆಯಲ್ಲಿ 10 ಜನರಿದ್ದಾರೆ. ಪ್ರತಿಯೊಬ್ಬರೂ ಇತರ 9 ಜನರ ಮಾತುಗಳನ್ನು ಒಂದೇ ಸೆಕೆಂಡಿನಲ್ಲಿ ಗಮನಿಸಿ, ಯಾರ ಮಾತು ತಮಗೆ ಹೆಚ್ಚು ಮುಖ್ಯವೋ ಅವರಿಗೆ ಹೆಚ್ಚು ಗಮನ (Attention Score) ಕೊಡುವಂತೆ.',
      keyTechnicalTerms: [
        { term: 'Query (Q)', explanation: 'ನಾನು ಏನನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇನೆ? (ಪ್ರಸ್ತುತ ಪದದ ಪ್ರಶ್ನೆ)' },
        { term: 'Key (K)', explanation: 'ನನ್ನಲ್ಲಿ ಯಾವ ಮಾಹಿತಿ ಇದೆ? (ಇತರ ಪದಗಳ ಲೇಬಲ್)' },
        { term: 'Value (V)', explanation: 'ನನ್ನ ನೈಜ ವಿವರವಾದ ಅರ್ಥ (ಮೌಲ್ಯ)' },
        { term: 'Softmax', explanation: 'ಎಲ್ಲಾ ಅಟೆನ್ಶನ್ ಸ್ಕೋರ್‌ಗಳನ್ನು 0 ರಿಂದ 1 ರವರೆಗಿನ ಶೇಕಡಾವಾರು ತೂಕವಾಗಿ ಪರಿವರ್ತಿಸುವ ಗಣಿತ ಸೂತ್ರ.' }
      ],
      summary: 'ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ಸ್ (Transformers) ಹಳೆಯ ನಿಧಾನಗತಿಯ RNN ಮಾದರಿಗಳನ್ನು ರದ್ದುಗೊಳಿಸಿ, GPU ಗಳಲ್ಲಿ ಲಕ್ಷಾಂತರ ಪದಗಳನ್ನು ಒಂದೇ ಕ್ಷಣದಲ್ಲಿ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಿಸಿತು.',
      quickCheckQuestion: {
        question: 'ಸೆಲ್ಫ್ ಅಟೆನ್ಶನ್ ಸೂತ್ರ ಯಾವುದು?',
        options: [
          'Attention(Q, K, V) = softmax(QK^T / sqrt(d_k)) * V',
          'Attention = Q + K + V',
          'Attention = Q * 0',
          'Attention = V / K'
        ],
        correctIndex: 0,
        explanation: 'Scaled Dot-Product Attention ಸೂತ್ರವು softmax(QK^T / sqrt(d_k)) V ಆಗಿದೆ.'
      }
    },
    'hi': {
      language: 'hi',
      languageName: 'हिन्दी',
      conceptName: 'सेल्फ-अटेंशन और ट्रांसफॉर्मर आर्किटेक्चर (Self-Attention)',
      simpleExplanation: 'सेल्फ-अटेंशन (Self-Attention) वह तंत्र है जिसके द्वारा मॉडल वाक्य के हर शब्द को बाकी सभी शब्दों के साथ तुलना करके सही संदर्भ (Context) समझता है। यह Q (Query), K (Key), और V (Value) मैट्रिक्स का उपयोग करता है।',
      analogyOrExample: 'जैसे एक बैठक में बोलते समय आप बाकी लोगों के हाव-भाव और बातों पर ध्यान देकर अपनी बात को प्रासंगिक बनाते हैं।',
      keyTechnicalTerms: [
        { term: 'Query (Q)', explanation: 'वर्तमान टोकन द्वारा मांगी गई जानकारी।' },
        { term: 'Key (K)', explanation: 'संदर्भ टोकन की पहचान।' },
        { term: 'Value (V)', explanation: 'टोकन की वास्तविक अर्थपूर्ण सामग्री।' },
        { term: 'Scale Factor sqrt(d_k)', explanation: 'ग्रेडिएंट्स को स्थिर रखने के लिए विभाजन।' }
      ],
      summary: 'Self-Attention ने 2017 में "Attention Is All You Need" पेपर के साथ पूरे AI जगत को बदल दिया।',
      quickCheckQuestion: {
        question: 'Transformer में QK^T को sqrt(d_k) से विभाजित क्यों किया जाता है?',
        options: ['Vanishing Gradients को रोकने और Softmax को संतुलित रखने के लिए', 'GPU को बंद करने के लिए', 'अक्षरों की गिनती के लिए', 'कोई कारण नहीं है'],
        correctIndex: 0,
        explanation: 'बड़ी डायमेंशन में डॉट प्रोडक्ट बहुत बड़ा न हो जाए इसलिए sqrt(d_k) से स्केल किया जाता है।'
      }
    }
  },
  'c08-rag-knowledge-retrieval': {
    'kn': {
      language: 'kn',
      languageName: 'ಕನ್ನಡ',
      conceptName: 'RAG - ರಿಟ್ರೈವಲ್-ಆಗ್ಮೆಂಟೆಡ್ ಜನರೇಷನ್ (Retrieval-Augmented Generation)',
      simpleExplanation: 'RAG ಎಂದರೆ AI ಮಾದರಿಯು ಉತ್ತರ ಕೊಡುವ ಮುನ್ನ, ನಿಮ್ಮ ಕಂಪನಿಯ ಖಾಸಗಿ ದಾಖಲೆಗಳು ಅಥವಾ ಇಂಟರ್ನೆಟ್‌ನಿಂದ ನಿಖರವಾದ ಲೇಖನಗಳನ್ನು ಹುಡುಕಿ (Retrieve), ಆ ಮಾಹಿತಿಯನ್ನು ಓದಿ ನಂತರ ಸತ್ಯವಾದ ಉತ್ತರವನ್ನು ಬರೆಯುವ (Generate) ಅದ್ಭುತ ವಿಧಾನವಾಗಿದೆ. ಇದು ಸುಳ್ಳು ಮಾಹಿತಿಯನ್ನು (Hallucination) ತಡೆಯುತ್ತದೆ!',
      analogyOrExample: 'ಉದಾಹರಣೆ: ಓಪನ್-ಬುಕ್ ಪರೀಕ್ಷೆಯಂತೆ! ವಿದ್ಯಾರ್ಥಿಯು ಎಲ್ಲವನ್ನೂ ನೆನಪಿನಲ್ಲಿಡದೆ, ನಿಖರವಾದ ರೆಫರೆನ್ಸ್ ಪುಸ್ತಕವನ್ನು ತೆರೆದು ನೋಡಿ ಸರಿಯಾದ ಉತ್ತರ ಬರೆಯುವಂತೆ.',
      keyTechnicalTerms: [
        { term: 'Chunking', explanation: 'ದೊಡ್ಡ PDF ದಾಖಲೆಗಳನ್ನು ಸಣ್ಣ ಅರ್ಥಪೂರ್ಣ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗಳಾಗಿ ವಿಭಜಿಸುವುದು.' },
        { term: 'Vector Database', explanation: 'ವೆಕ್ಟರ್ ಎಂಬೆಡ್ಡಿಂಗ್‌ಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ ಕ್ಷಣಾರ್ಧದಲ್ಲಿ ಹುಡುಕುವ ಡಾಟಾಬೇಸ್.' },
        { term: 'Grounded Generation', explanation: 'ಕೇವಲ ಕೊಟ್ಟಿರುವ ಸತ್ಯ ದಾಖಲೆಯ ಆಧಾರದ ಮೇಲೆ ಮಾತ್ರ ಉತ್ತರಿಸುವುದು.' }
      ],
      summary: 'RAG ಕಂಪನಿಗಳಿಗೆ ತಮ್ಮ ರಹಸ್ಯ ದಾಖಲೆಗಳನ್ನು AI ಗೆ ಮರುತರಬೇತಿ (Fine-tuning) ನೀಡದೆ ಬಳಸಲು ಅವಕಾಶ ನೀಡುತ್ತದೆ.',
      quickCheckQuestion: {
        question: 'RAG ನ ಮುಖ್ಯ ಪ್ರಯೋಜನವೇನು?',
        options: ['ಹೊಸ ನಿಖರ ಮಾಹಿತಿಯನ್ನು ನೀಡಿ Hallucination ತಡೆಯುವುದು', 'ಕಂಪ್ಯೂಟರ್ ತೂಕ ಕಡಿಮೆ ಮಾಡುವುದು', 'ಇಂಟರ್ನೆಟ್ ಆಫ್ ಮಾಡುವುದು', 'ಕೇವಲ ಇಮೇಜ್ ರಚಿಸುವುದು'],
        correctIndex: 0,
        explanation: 'RAG ನೈಜ ದಾಖಲೆಗಳನ್ನು ಉಲ್ಲೇಖಿಸಿ (Citations) ನಿಖರ ಉತ್ತರಿಸುತ್ತದೆ.'
      }
    }
  }
};

export function getAiExplanationForConcept(
  conceptId: string,
  conceptName: string,
  conceptWhatIsIt: string,
  conceptHowDoesItWork: string,
  conceptWhyDoesItMatter: string,
  langCode: string
): AiExplanationPayload {
  const langInfo = SUPPORTED_LANGUAGES.find(l => l.code === langCode) || SUPPORTED_LANGUAGES[0];
  
  // Check if we have precomputed rich content
  if (PRECOMPUTED_EXPLANATIONS[conceptId] && PRECOMPUTED_EXPLANATIONS[conceptId][langCode]) {
    return PRECOMPUTED_EXPLANATIONS[conceptId][langCode];
  }
  
  // Dynamic generation template based on target language
  const isKn = langCode === 'kn';
  const isHi = langCode === 'hi';
  const isEs = langCode === 'es';
  const isFr = langCode === 'fr';
  const isDe = langCode === 'de';
  const isTe = langCode === 'te';
  const isTa = langCode === 'ta';
  
  let prefix = `[${langInfo.nativeName} Explanation] `;
  let summaryPrefix = 'Key Takeaway';
  
  if (isKn) {
    prefix = 'ಸರಳ ವಿವರಣೆ: ';
    summaryPrefix = 'ಮುಖ್ಯ ಸಾರಾಂಶ';
  } else if (isHi) {
    prefix = 'सरल व्याख्या: ';
    summaryPrefix = 'मुख्य निष्कर्ष';
  } else if (isEs) {
    prefix = 'Explicación clara: ';
    summaryPrefix = 'Conclusión clave';
  } else if (isTe) {
    prefix = 'సులభమైన వివరణ: ';
    summaryPrefix = 'ముఖ్య సారాంశం';
  } else if (isTa) {
    prefix = 'எளிய விளக்கம்: ';
    summaryPrefix = 'முக்கிய சுருக்கம்';
  }

  return {
    language: langCode,
    languageName: langInfo.nativeName,
    conceptName: `${conceptName} (${langInfo.nativeName})`,
    simpleExplanation: `${prefix}${conceptWhatIsIt}`,
    analogyOrExample: `💡 Practical Mental Model: ${conceptWhyDoesItMatter}`,
    keyTechnicalTerms: [
      { term: 'Core Mechanism', explanation: conceptHowDoesItWork.slice(0, 160) + '...' },
      { term: 'Architecture Role', explanation: `Essential foundation for Generative AI mastering.` }
    ],
    summary: `${summaryPrefix}: ${conceptName} is vital for production AI engineering.`,
    quickCheckQuestion: {
      question: `What is the core purpose of ${conceptName}?`,
      options: [
        conceptWhatIsIt.slice(0, 85) + '...',
        'It is an unrelated legacy database utility',
        'It formats random text without semantics',
        'It reduces screen resolution'
      ],
      correctIndex: 0,
      explanation: `Correct! ${conceptName} enables high-performance generative modeling.`
    }
  };
}
