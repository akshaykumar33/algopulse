'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = tokens[ptr++];
    const j = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const arr = s.split('').sort();
    const perms = [];
    const used = new Uint8Array(arr.length);
    const cur = [];
    function gen() {
      if (cur.length === arr.length) {
        perms.push(cur.join(''));
        return;
      }
      for (let i = 0; i < arr.length; i++) {
        if (used[i]) continue;
        used[i] = 1;
        cur.push(arr[i]);
        gen();
        cur.pop();
        used[i] = 0;
      }
    }
    gen();
    const a = perms[j - 1];
    const b = perms[k - 1];
    let A = 0;
    for (let i = 0; i < a.length; i++) if (a[i] === b[i]) A++;
    const B = a.length - A;
    out.push(A + 'A' + B + 'B');
  }
  console.log(out.join('\n'));
}
solve();

