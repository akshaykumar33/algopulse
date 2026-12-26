const test = require('node:test');
const assert = require('node:assert/strict');
const { resolveVoice, voices, detectLang } = require('./index');
const { replyLang } = require('./detect');
const { prosody, VOICES } = require('./edge');
const { quickPlan } = require('../agent');
const acted = require('./gemini');

test('Multilingual Female Voice Registry', () => {
  assert.equal(resolveVoice('hi-IN'), 'hi-IN-SwaraNeural');
  assert.equal(resolveVoice('en-US'), 'en-US-AvaMultilingualNeural');
  assert.equal(resolveVoice('en-IN'), 'en-IN-NeerjaExpressiveNeural');
  assert.equal(resolveVoice('kn-IN'), 'kn-IN-SapnaNeural');
  assert.equal(resolveVoice('mr-IN'), 'mr-IN-AarohiNeural');
  assert.equal(resolveVoice('ta-IN'), 'ta-IN-PallaviNeural');
  assert.equal(resolveVoice('te-IN'), 'te-IN-ShrutiNeural');
  assert.equal(resolveVoice('es-ES'), 'es-ES-ElviraNeural');
  assert.equal(resolveVoice('fr-FR'), 'fr-FR-DeniseNeural');
  assert.equal(resolveVoice('ja-JP'), 'ja-JP-NanamiNeural');
});

test('Language Script and Keyword Detection', () => {
  assert.equal(detectLang('नमस्ते आप कैसे हैं'), 'hi-IN');
  assert.equal(detectLang('ಹೇಗಿದ್ದೀರಾ'), 'kn-IN');
  assert.equal(detectLang('வணக்கம்'), 'ta-IN');
  assert.equal(detectLang('Hola amigo cómo estás'), 'es-ES');
  assert.equal(detectLang('Bonjour mon amour'), 'fr-FR');
  assert.equal(detectLang('niche jao please'), 'hi-IN');
  assert.equal(detectLang('upar chalo na'), 'hi-IN');
});

test('Voices JSON Structure', () => {
  assert.ok(voices.edge['hi-IN']);
  assert.equal(voices.edge['hi-IN'].gender, 'female');
  assert.ok(voices.edge['en-US']);
  assert.equal(voices.edge['en-US'].gender, 'female');
});

test('Detection follows the speaker, including mixed and Latin-script speech', () => {
  const cases = [
    ['kaise ho jaan, aaj mera mood off hai', 'hi-IN'],
    ['mujhe two pointers samjhao na', 'hi-IN'],
    ['hey, how are you feeling today?', 'en-US'],
    ['scroll down', 'en-US'],
    ["tu m'as manqué aujourd'hui", 'fr-FR'],
    ['hola mi amor, te extrañé mucho', 'es-ES'],
    ['ich habe dich heute vermisst', 'de-DE'],
    ['oi, senti sua falta hoje', 'pt-BR'],
    ['ciao, come stai oggi', 'it-IT'],
    ['मला तुझी आठवण आली', 'mr-IN'],
    ['你好吗', 'zh-CN'],
    ['元気ですか', 'ja-JP'],
    ['آپ کیسے ہیں', 'ur-PK'],
    ['xyzzy', null],
  ];
  for (const [text, want] of cases) assert.equal(detectLang(text), want, text);
});

test('A reply is voiced in its own language', () => {
  assert.equal(replyLang("Tu m'as manqué aussi, mon cœur", 'fr-FR', 'en-US'), 'fr-FR');
  assert.equal(replyLang('Mi vida, ven aquí', 'es-ES', 'hi-IN'), 'es-ES');
  assert.equal(replyLang('मैं यहीं हूँ जान', 'en-US', 'en-US'), 'hi-IN');
  assert.equal(replyLang('Come closer to me, gorgeous', 'hi-IN', 'hi-IN'), 'en-US');
  assert.equal(replyLang('Come closer, gorgeous', 'en-IN', 'hi-IN'), 'en-IN');
  assert.equal(replyLang('Aap kaise ho jaan', 'hi-IN', 'hi-IN'), 'en-IN');
});

test('Node and Python agree on voices, and flirting is lower and slower', () => {
  const py = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../../tools/tts/server.py'), 'utf8');
  for (const key of ['en-us', 'en-in', 'hi-in', 'kn-in']) assert.ok(py.includes(`"${key}": "${VOICES[key]}"`), key);
  assert.deepEqual(prosody('flirt'), { pitch: '-6Hz', rate: '-12%' });
});

test('Commands answer in the spoken language, and feelings are not commands', async () => {
  const { plan } = require('../agent');
  const down = await plan({ text: 'scroll down' }, { userLang: 'hi-IN' });
  assert.equal(down.lang, 'en-US');
  assert.equal(down.steps[0].action, 'scroll-down');
  assert.equal((await plan({ text: 'niche jao' }, { userLang: 'en-US' })).lang, 'hi-IN');
  assert.equal(quickPlan("i'm feeling down"), null);
  assert.equal(quickPlan('aaj mood down hai'), null);
});

test('The acted voice rests for as long as the quota message says', () => {
  assert.equal(acted.restFor('Please retry in 12h24m6s or upgrade'), (12 * 3600 + 24 * 60 + 6) * 1000);
  assert.equal(acted.restFor('Please retry in 58s'), 58000);
  assert.equal(acted.restFor('Please retry in 2m5.5s'), 125500);
  assert.equal(acted.restFor('Quota exceeded for metric'), 3600000);
  assert.equal(acted.restFor('socket hang up'), 60000);
  assert.match(acted.styleFor('flirt'), /breathy/);
});
