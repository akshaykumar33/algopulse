const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function calc(s, startChar, type) {
  const n = s.length;
  const wb = [];
  const wg = [];
  for (let i = 0; i < n; i++) {
    const exp = (i & 1) === 0 ? startChar : (startChar === 'B' ? 'G' : 'B');
    if (s[i] !== exp) {
      if (s[i] === 'B') wb.push(i);
      else wg.push(i);
    }
  }
  const k = wb.length;
  if (type === 0) return k;
  let cost = 0;
  for (let i = 0; i < k; i++) {
    const d = wb[i] - wg[i];
    cost += d >= 0 ? d : -d;
  }
  return cost;
}

function solve() {
  const T = parseInt(data[idx++], 10);
  const out = new Array(T);
  for (let t = 0; t < T; t++) {
    const type = parseInt(data[idx++], 10);
    const s = data[idx++];
    const n = s.length;
    let cb = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === 'B') cb++;
    }
    const cg = n - cb;
    if (cb - cg > 1 || cg - cb > 1) {
      out[t] = -1;
    } else if (cb > cg) {
      out[t] = calc(s, 'B', type);
    } else if (cg > cb) {
      out[t] = calc(s, 'G', type);
    } else {
      const a = calc(s, 'B', type);
      const b = calc(s, 'G', type);
      out[t] = a < b ? a : b;
    }
  }
  console.log(out.join('\n'));
}

solve();
