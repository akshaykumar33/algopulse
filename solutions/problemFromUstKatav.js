'use strict';
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let p = 0;
const len = data.length;
const readInt = () => {
  while (p < len && data.charCodeAt(p) <= 32) p++;
  let res = 0;
  while (p < len && data.charCodeAt(p) > 32) {
    res = res * 10 + (data.charCodeAt(p++) - 48);
  }
  return res;
};
const out = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const prv = new Int32Array(n);
    const nxt = new Int32Array(n);
    const st = new Int32Array(n);
    let top = 0;
    for (let i = 0; i < n; i++) {
      while (top > 0 && a[st[top - 1]] > a[i]) top--;
      prv[i] = top > 0 ? st[top - 1] : -1;
      st[top++] = i;
    }
    top = 0;
    for (let i = n - 1; i >= 0; i--) {
      while (top > 0 && a[st[top - 1]] > a[i]) top--;
      nxt[i] = top > 0 ? st[top - 1] : n;
      st[top++] = i;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const l = i - prv[i];
      const r = nxt[i] - i;
      if (l === 1 || r === 1) ans += l + r - 1;
      else ans += 2;
    }
    out.push(ans);
  }
}
solve();
console.log(out.join('\n'));
