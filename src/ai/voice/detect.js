const SCRIPTS = [
  [/[ऀ-ॿ]/g, 'hi-IN'],
  [/[ಀ-೿]/g, 'kn-IN'],
  [/[஀-௿]/g, 'ta-IN'],
  [/[ఀ-౿]/g, 'te-IN'],
  [/[ঀ-৿]/g, 'bn-IN'],
  [/[઀-૿]/g, 'gu-IN'],
  [/[ഀ-ൿ]/g, 'ml-IN'],
  [/[਀-੿]/g, 'pa-IN'],
  [/[぀-ヿ一-龯]/g, 'ja-JP'],
  [/[가-힯]/g, 'ko-KR'],
  [/[؀-ۿ]/g, 'ar-SA'],
  [/[Ѐ-ӿ]/g, 'ru-RU'],
];

const set = (s) => new Set(s.split(' '));
const MARATHI = set('आहे आहेस आहात आहेत काय मला तुला तुझी तुझा तुझे माझा माझी माझे नाही कसा कशी कसं आणि झाल झालं बघ सांग आपण इथे तिथे खूप छान');

// Everyday words that point to one language. Some are shared, so the most hits win.
const WORDS = {
  'hi-IN': set('kya kyu kyun kaise kaisi kaisa karo karna karke karti karta chalo bhai batao bata sawal samjhao samjha dekho chalao likho haan nahi nahin pehle baad suno bolo namaste shukriya dhanyawad niche neeche upar jaan jaanu babu shona hai hain hoon tum tumhe tumhari tumhara mujhe mera meri mere aap aapka aapki aaj kal bahut bohot accha acha yaar pyaar pyar kholo gaya gayi raha rahi abhi kuch thoda kab kahan aur ho'),
  'es-ES': set('hola gracias buenos buenas siguiente problema abrir amigo amigos amor cariño claro te quiero extrañé estás estoy cómo qué mucho muy pero ayúdame puedes por favor conmigo eres mi hoy tengo'),
  'fr-FR': set("bonjour salut merci oui problème ouvrir suivant mon amour tu je suis vous est très aujourd'hui m'as t'aime j'ai c'est avec pour moi toi manqué ça va plaît peux"),
  'de-DE': set('hallo danke bitte nächste aufgabe öffnen schön liebe ich du bist mich dich nicht heute wie geht dir und ist mir habe vermisst kannst'),
  'it-IT': set('ciao grazie prossimo apri amore sei sono oggi ti amo bella come stai mi manchi perché molto favore anche puoi'),
  'pt-BR': set('olá oi obrigado obrigada próximo você saudade estou não meu minha hoje muito tudo bem senti sua falta favor amor'),
  'en-US': set("the a an is are am was were you your i i'm im my me it this that what how why when where can could will would do does did don't and or but with for to of in on at hey hi hello please thanks scroll down up next previous open show run go move stop help today feeling love miss"),
};

// Detects the language of one utterance; null when the words give no clear answer.
function detectLang(text) {
  if (!text) return null;
  const s = String(text);
  const tokens = s.toLowerCase().replace(/’/g, "'").match(/[\p{L}\p{M}']+/gu) || [];
  let best = null;
  let most = 0;
  for (const [re, code] of SCRIPTS) {
    const k = (s.match(re) || []).length;
    if (k > most) {
      most = k;
      best = code;
    }
  }
  if (best === 'hi-IN' && tokens.some((t) => MARATHI.has(t))) return 'mr-IN';
  if (best === 'ja-JP' && !/[぀-ヿ]/.test(s)) return 'zh-CN';
  if (best === 'ar-SA' && /[ٹڈڑںےہگچپ]/.test(s)) return 'ur-PK';
  if (best) return best;

  const hits = (code) => tokens.filter((t) => WORDS[code].has(t)).length;
  for (const code of Object.keys(WORDS)) {
    const k = hits(code);
    if (k > most) {
      most = k;
      best = code;
    }
  }
  // Hinglish is full of English words, so two Hindi ones outweigh them.
  if (best === 'en-US' && hits('hi-IN') >= 2) return 'hi-IN';
  return best;
}

const LATIN = /^(en|es|fr|de|it|pt|nl|sv|da|nb|no|fi|pl|cs|sk|ro|hu|tr|id|ms|vi|fil|tl|sw|hr|ca)\b/i;
const base = (x) => String(x || '').toLowerCase().split('-')[0];

// The voice for a reply. The script decides when there is one; Latin text is ambiguous,
// so the model's own tag wins there unless it names a language not written in Latin.
function replyLang(reply, tagged, fallback) {
  const found = detectLang(reply);
  const latin = !/[\u0370-\u1fff\u3040-\ud7af]/.test(String(reply || ''));
  if (!latin) {
    const devanagari = found === 'hi-IN' && /^(mr|ne|sa|kok|mai|bho)$/.test(base(tagged));
    if (tagged && (base(tagged) === base(found) || devanagari)) return tagged;
    return found || tagged || fallback || 'en-US';
  }
  if (tagged && LATIN.test(tagged)) return tagged;
  if (found === 'hi-IN') return 'en-IN';
  return found || (LATIN.test(fallback || '') ? fallback : 'en-US');
}

module.exports = { detectLang, replyLang };
