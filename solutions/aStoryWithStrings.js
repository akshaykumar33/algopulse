const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

function solve() {
  if (data.length < 2) return;
  const s1 = data[0];
  const s2 = data[1];
  const n1 = s1.length;
  const maxSt = 2 * n1 + 5;
  const len = new Int32Array(maxSt);
  const link = new Int32Array(maxSt);
  const next = new Int32Array(maxSt * 26);
  next.fill(-1);
  link[0] = -1;
  len[0] = 0;
  let sz = 1;
  let last = 0;

  for (let i = 0; i < n1; i++) {
    const c = s1.charCodeAt(i) - 97;
    const cur = sz++;
    len[cur] = len[last] + 1;
    let p = last;
    while (p !== -1 && next[p * 26 + c] === -1) {
      next[p * 26 + c] = cur;
      p = link[p];
    }
    if (p === -1) {
      link[cur] = 0;
    } else {
      const q = next[p * 26 + c];
      if (len[p] + 1 === len[q]) {
        link[cur] = q;
      } else {
        const clone = sz++;
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        const qBase = q * 26;
        const cBase = clone * 26;
        for (let k = 0; k < 26; k++) next[cBase + k] = next[qBase + k];
        while (p !== -1 && next[p * 26 + c] === q) {
          next[p * 26 + c] = clone;
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    last = cur;
  }

  let v = 0;
  let curLen = 0;
  let bestLen = 0;
  let bestEnd = 0;
  const n2 = s2.length;
  for (let i = 0; i < n2; i++) {
    const c = s2.charCodeAt(i) - 97;
    while (v !== 0 && next[v * 26 + c] === -1) {
      v = link[v];
      curLen = len[v];
    }
    const nxt = next[v * 26 + c];
    if (nxt !== -1) {
      v = nxt;
      curLen++;
    }
    if (curLen > bestLen) {
      bestLen = curLen;
      bestEnd = i;
    }
  }

  if (bestLen === 0) {
    console.log('0');
  } else {
    console.log(s2.slice(bestEnd - bestLen + 1, bestEnd + 1) + '\n' + bestLen);
  }
}

solve();
