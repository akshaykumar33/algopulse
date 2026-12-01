var maxScoreWords = function(words, letters, score) {
  const avail = new Int32Array(26);
  for (let i = 0; i < letters.length; i++) avail[letters[i].charCodeAt(0) - 97]++;
  const n = words.length;
  const wCnt = [];
  const wScore = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const c = new Int32Array(26);
    let sc = 0;
    const w = words[i];
    for (let j = 0; j < w.length; j++) {
      const ch = w.charCodeAt(j) - 97;
      c[ch]++;
      sc += score[ch];
    }
    wCnt.push(c);
    wScore[i] = sc;
  }
  let ans = 0;
  const dfs = (idx, cur) => {
    if (cur > ans) ans = cur;
    if (idx === n) return;
    dfs(idx + 1, cur);
    const c = wCnt[idx];
    let ok = true;
    for (let k = 0; k < 26; k++) {
      if (avail[k] < c[k]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      for (let k = 0; k < 26; k++) avail[k] -= c[k];
      dfs(idx + 1, cur + wScore[idx]);
      for (let k = 0; k < 26; k++) avail[k] += c[k];
    }
  };
  dfs(0, 0);
  return ans;
};
var solve = maxScoreWords;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = maxScoreWords;
