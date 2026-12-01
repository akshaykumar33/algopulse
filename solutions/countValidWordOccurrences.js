var countWordOccurrences = function(chunks, queries) {
  const s = chunks.join('');
  const n = s.length;
  const freq = new Map();
  let start = -1;
  const isLower = (c) => c >= 97 && c <= 122;
  for (let i = 0; i <= n; i++) {
    let valid = false;
    if (i < n) {
      const c = s.charCodeAt(i);
      if (isLower(c)) valid = true;
      else if (c === 45 && i > 0 && i + 1 < n && isLower(s.charCodeAt(i - 1)) && isLower(s.charCodeAt(i + 1))) valid = true;
    }
    if (valid) {
      if (start === -1) start = i;
    } else if (start !== -1) {
      const w = s.slice(start, i);
      freq.set(w, (freq.get(w) || 0) + 1);
      start = -1;
    }
  }
  return queries.map(q => freq.get(q) || 0);
};
var solve = countWordOccurrences;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    const res = solve(...parsed);
    console.log(JSON.stringify(res));
  }
}
module.exports = countWordOccurrences;
