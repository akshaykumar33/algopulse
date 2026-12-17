'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const k = nextInt();
  const p = nextInt();
  const evens = [];
  const odds = [];
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    if (x % 2 === 0) evens.push(x);
    else odds.push(x);
  }
  const needOdd = k - p;
  if (odds.length < needOdd || (odds.length - needOdd) % 2 !== 0) {
    console.log('NO');
    return;
  }
  const oddPairs = (odds.length - needOdd) >> 1;
  if (evens.length + oddPairs < p) {
    console.log('NO');
    return;
  }
  const parts = Array.from({ length: k }, () => []);
  let oi = 0, ei = 0;
  for (let i = 0; i < needOdd; i++) parts[i].push(odds[oi++]);
  let pi = needOdd;
  while (pi < k && ei < evens.length) parts[pi++].push(evens[ei++]);
  while (pi < k && oi + 1 < odds.length) {
    parts[pi].push(odds[oi++], odds[oi++]);
    pi++;
  }
  while (ei < evens.length) parts[0].push(evens[ei++]);
  while (oi < odds.length) parts[0].push(odds[oi++]);
  const out = ['YES'];
  for (let i = 0; i < k; i++) out.push(parts[i].length + ' ' + parts[i].join(' '));
  console.log(out.join('\n'));
}
solve();
