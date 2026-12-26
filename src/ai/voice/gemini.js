/**
 * Gemini's acted voice: one young adult woman who speaks every language and takes
 * direction, so she can whisper, tease or comfort instead of reading. The free tier
 * allows only a few clips a day per model, so each model rests once it says so and the
 * caller falls back to the unlimited Edge voice at once.
 */

const https = require('https');
const { env } = require('../config');

const VOICE = 'Sulafat';
const VOICES = ['Sulafat', 'Aoede', 'Zephyr', 'Despina', 'Achernar'];
const MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview'];
const BUDGET_MS = 6000;

// Kept short: the model holds a steadier character with less direction.
const STYLES = {
  flirt: 'low, breathy and intimate, slow and teasing, smiling',
  love: 'tender and breathy, close to the ear, deeply affectionate',
  kiss: 'soft whisper, warm and lingering',
  possessive: 'low and velvety, playfully jealous',
  baby: 'soft and close, pampering',
  pout: 'sulky and teasing, low voice',
  sad: 'gentle, quiet and tender',
  cry: 'gentle, quiet, a little shaky',
  laugh: 'laughing softly while speaking',
  giggle: 'amused, breathy, smiling',
  proud: 'delighted, warm and admiring',
  sleepy: 'drowsy, husky whisper',
  calm: 'low, slow and soothing',
};
const styleFor = (mood) => STYLES[mood] || 'warm, low and intimate, natural conversational pace, smiling';

const resting = new Map();
function restFor(message) {
  const m = String(message);
  const wait = m.match(/retry in (?:(\d+)h)?(?:(\d+)m(?!s))?(?:([\d.]+)s)?/i);
  const ms = wait ? ((Number(wait[1]) || 0) * 3600 + (Number(wait[2]) || 0) * 60 + (Number(wait[3]) || 0)) * 1000 : 0;
  return ms || (/quota|429|rate limit/i.test(m) ? 60 * 60 * 1000 : 60 * 1000);
}

const apiKey = () => env('GEMINI_API_KEY') || env('GOOGLE_API_KEY');
const models = () => {
  const own = env('GEMINI_TTS_MODELS');
  return own ? own.split(',').map((m) => m.trim()).filter(Boolean) : MODELS;
};
const awake = () => models().filter((m) => (resting.get(m) || 0) < Date.now());

function readAudio(raw) {
  return raw
    .split('\n')
    .filter((l) => l.startsWith('data:'))
    .flatMap((l) => JSON.parse(l.slice(5)).candidates?.[0]?.content?.parts || [])
    .filter((p) => p.inlineData?.data)
    .map((p) => Buffer.from(p.inlineData.data, 'base64'));
}

function request(model, { text, voice, style }, timeoutMs) {
  // 3.8 takes direction beside the transcript; written into the text it would be read aloud.
  const part = /^gemini-3\.[89]|^gemini-[4-9]/.test(model) ? { text, speechMetadata: { style } } : { text: `[${style}] ${text}` };
  const payload = JSON.stringify({
    contents: [{ role: 'user', parts: [part] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
  });
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'generativelanguage.googleapis.com',
        // Streaming is not used for playback, but this route answers several times faster.
        path: `/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`,
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload), 'x-goog-api-key': apiKey() },
      },
      (res) => {
        res.setEncoding('utf8');
        let raw = '';
        res.on('data', (c) => (raw += c));
        res.on('error', reject);
        res.on('end', () => {
          clearTimeout(timer);
          if (res.statusCode !== 200) return reject(new Error(`${model}: HTTP ${res.statusCode} ${raw.slice(0, 1500)}`));
          try {
            const chunks = readAudio(raw);
            if (!chunks.length) return reject(new Error(`${model}: no audio returned`));
            resolve(Buffer.concat(chunks));
          } catch (err) {
            reject(err);
          }
        });
      }
    );
    const timer = setTimeout(() => req.destroy(new Error(`${model}: timed out`)), timeoutMs);
    req.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    req.end(payload);
  });
}

async function speak({ text, mood, voice }) {
  if (!apiKey()) throw new Error('GEMINI_API_KEY is not set');
  const name = VOICES.includes(voice) ? voice : VOICE;
  const until = Date.now() + BUDGET_MS;
  const tried = [];
  for (const model of awake()) {
    const left = until - Date.now();
    if (left < 1500) break;
    try {
      const pcm = await request(model, { text, voice: name, style: styleFor(mood) }, left);
      return { pcm: pcm.toString('base64'), rate: 24000, voice: name, engine: 'gemini', model };
    } catch (err) {
      tried.push(err.message.slice(0, 160));
      resting.set(model, Date.now() + restFor(err.message));
    }
  }
  throw new Error(tried.join(' | ') || 'every acted voice is resting');
}

module.exports = { speak, styleFor, restFor };
