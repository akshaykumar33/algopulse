var longestSubsequenceRepeatedK = function(s, k) {
  const n = s.length;
  const freq = new Int32Array(26);
  for (let i = 0; i < n; i++) freq[s.charCodeAt(i) - 97]++;
  const cap = new Int32Array(26);
  const chars = [];
  for (let c = 0; c < 26; c++) {
    cap[c] = (freq[c] / k) | 0;
    if (cap[c] > 0) chars.push(c);
  }
  const nxt = new Int16Array((n + 1) * 26);
  nxt.fill(n);
  for (let i = n - 1; i >= 0; i--) {
    const base = i * 26;
    const prev = (i + 1) * 26;
    for (let c = 0; c < 26; c++) nxt[base + c] = nxt[prev + c];
    nxt[base + s.charCodeAt(i) - 97] = i;
  }
  const ok = (arr) => {
    let pos = -1;
    for (let t = 0; t < k; t++) {
      for (let i = 0; i < arr.length; i++) {
        pos = nxt[(pos + 1) * 26 + arr[i]];
        if (pos >= n) return false;
      }
    }
    return true;
  };
  let ans = [];
  let q = [{ seq: [], used: new Int8Array(26) }];
  while (q.length > 0) {
    const nq = [];
    for (let qi = 0; qi < q.length; qi++) {
      const cur = q[qi];
      for (let ci = 0; ci < chars.length; ci++) {
        const c = chars[ci];
        if (cur.used[c] >= cap[c]) continue;
        const nseq = cur.seq.slice();
        nseq.push(c);
        if (ok(nseq)) {
          ans = nseq;
          const nused = cur.used.slice();
          nused[c]++;
          nq.push({ seq: nseq, used: nused });
        }
      }
    }
    q = nq;
  }
  return ans.map(c => String.fromCharCode(97 + c)).join('');
};
var solve = longestSubsequenceRepeatedK;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = longestSubsequenceRepeatedK;
