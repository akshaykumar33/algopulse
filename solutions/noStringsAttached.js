const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const s = toks[ptr++];
    const n = s.length;
    const right = new Int32Array(26);
    const left = new Int32Array(26);
    for (let i = 0; i < n; i++) right[s.charCodeAt(i) - 97]++;
    let baseY = 0;
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i) - 97;
      right[c]--;
      for (let x = c + 1; x < 26; x++) baseY += right[x];
    }
    for (let i = 0; i < n; i++) right[s.charCodeAt(i) - 97]++;
    let best = baseY;
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i) - 97;
      right[c]--;
      let oldInv = 0;
      for (let x = 0; x < c; x++) oldInv += left[x];
      for (let x = c + 1; x < 26; x++) oldInv += right[x];
      let prefL = 0;
      let suffR = 0;
      for (let x = 0; x < 26; x++) suffR += right[x];
      for (let k = 0; k < 26; k++) {
        suffR -= right[k];
        const newInv = prefL + suffR;
        const val = baseY - oldInv + newInv + Math.abs(k - c);
        if (val < best) best = val;
        prefL += left[k];
      }
      left[c]++;
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
