'use strict';
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(input[idx++], 10);
const readStr = () => input[idx++];
const output = [];
function solve() {
  const T = readInt();
  const par = new Int32Array(26);
  const find = (x) => {
    while (par[x] !== x) {
      par[x] = par[par[x]];
      x = par[x];
    }
    return x;
  };
  const unite = (a, b) => {
    a = find(a);
    b = find(b);
    if (a === b) return;
    if (a < b) par[b] = a;
    else par[a] = b;
  };
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();
    for (let i = 0; i < 26; i++) par[i] = i;
    for (let i = 0, j = n - 1; i < j; i++, j--) {
      const a = s.charCodeAt(i) - 97;
      const b = s.charCodeAt(j) - 97;
      if (a !== b) unite(a, b);
    }
    let ans = 0;
    for (let c = 25; c >= 1; c--) {
      if (find(c) !== c) {
        ans++;
        unite(c, c - 1);
      }
    }
    output.push(ans);
  }
}
solve();
console.log(output.join('\n'));
