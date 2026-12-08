const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  const cnt = new Int32Array(n + 1);
  let ok = true;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    a[i] = v;
    cnt[v]++;
    if (cnt[v] > 2) ok = false;
  }
  if (!ok) {
    out.push('NO');
    continue;
  }
  const miss = [];
  for (let v = 1; v <= n; v++) {
    if (cnt[v] === 0) miss.push(v);
  }
  const p = new Int32Array(n);
  const q = new Int32Array(n);
  const pos1 = [];
  const pos2 = [];
  const seen = new Uint8Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = a[i];
    if (cnt[v] === 1) {
      p[i] = v;
      q[i] = v;
    } else if (!seen[v]) {
      seen[v] = 1;
      p[i] = v;
      pos2.push(i);
    } else {
      q[i] = v;
      pos1.push(i);
    }
  }
  pos1.sort((x, y) => a[x] - a[y]);
  pos2.sort((x, y) => a[x] - a[y]);
  let mIdx = 0;
  for (let i = 0; i < pos1.length; i++) {
    const idx = pos1[i];
    const mv = miss[mIdx];
    if (mv > a[idx]) { ok = false; break; }
    p[idx] = mv;
    q[pos2[i]] = mv;
    mIdx++;
  }
  if (!ok) {
    out.push('NO');
  } else {
    out.push('YES', p.join(' '), q.join(' '));
  }
}
console.log(out.join('\n'));
