'use strict';

const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!s) return;
  const n = s.length;
  const suf = new Uint8Array(n + 1);
  suf[n] = 255;
  for (let i = n - 1; i >= 0; i--) {
    const c = s.charCodeAt(i);
    suf[i] = c < suf[i + 1] ? c : suf[i + 1];
  }
  const st = [];
  const res = [];
  for (let i = 0; i < n; i++) {
    st.push(s.charCodeAt(i));
    while (st.length > 0 && st[st.length - 1] <= suf[i + 1]) {
      res.push(String.fromCharCode(st.pop()));
    }
  }
  console.log(res.join(''));
}

solve();
