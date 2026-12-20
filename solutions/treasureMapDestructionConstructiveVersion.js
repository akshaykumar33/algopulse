const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const b = new Int32Array(n);
    const diff = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      const v = Number(data[ptr++]);
      b[i] = v;
      if (v > 0) {
        const l = i - v + 1 < 0 ? 0 : i - v + 1;
        const r = i + v - 1 >= n ? n - 1 : i + v - 1;
        diff[l]++;
        diff[r + 1]--;
      }
    }
    const s = new Uint8Array(n);
    let cur = 0;
    let ones = 0;
    for (let i = 0; i < n; i++) {
      cur += diff[i];
      if (cur === 0) {
        s[i] = 1;
        ones++;
      }
    }
    if (ones === 0) {
      out.push('-1');
      continue;
    }
    const INF = n + 5;
    const dist = new Int32Array(n);
    let last = -INF;
    for (let i = 0; i < n; i++) {
      if (s[i] === 1) last = i;
      dist[i] = i - last;
    }
    last = INF;
    for (let i = n - 1; i >= 0; i--) {
      if (s[i] === 1) last = i;
      if (last - i < dist[i]) dist[i] = last - i;
    }
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (b[i] !== -1 && dist[i] !== b[i]) {
        ok = false;
        break;
      }
    }
    if (!ok) {
      out.push('-1');
    } else {
      let str = '';
      for (let i = 0; i < n; i++) str += s[i] === 1 ? '1' : '0';
      out.push(str);
    }
  }
  console.log(out.join('\n'));
}

solve();
