const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/partitionOfABinaryString.js');
function brute(s) {
  const n = s.length; let best = -1, cnt = 0;
  const assign = new Array(n);
  function rec(i, k) {
    if (i === n) {
      const sets = Array.from({ length: k }, () => []);
      for (let x = 0; x < n; x++) sets[assign[x]].push(x);
      let c = 0;
      for (const S of sets) {
        for (const x of S) for (const y of S) if (x < y && s[x] !== s[y] && y - x !== 1) return;
        c += S.length * new Set(S.map(x => s[x])).size;
      }
      if (c > best) { best = c; cnt = 1; } else if (c === best) cnt++;
      return;
    }
    for (let j = 0; j <= k; j++) { assign[i] = j; rec(i + 1, Math.max(k, j + 1)); }
  }
  rec(0, 0);
  return best + ' ' + cnt;
}
const T = 300; let inp = T + '\n'; const exp = [];
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 8); let s = '';
  for (let i = 0; i < n; i++) s += Math.random() < .5 ? '0' : '1';
  inp += n + '\n' + s + '\n'; exp.push(brute(s));
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
