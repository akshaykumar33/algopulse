'use strict';
const fs = require('fs');
function gcd(a, b) {
  while (b !== 0n) { const t = a % b; a = b; b = t; }
  return a;
}
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const t = BigInt(tokens[0]);
  let w = BigInt(tokens[1]);
  let b = BigInt(tokens[2]);
  if (w > b) { const tmp = w; w = b; b = tmp; }
  const g = gcd(w, b);
  const wg = w / g;
  let num = 0n;
  if (wg <= t / b) {
    const lcm = wg * b;
    const cnt = t / lcm;
    const rem = t % lcm;
    num = cnt * w - 1n + (rem + 1n < w ? rem + 1n : w);
  } else {
    num = t < w - 1n ? t : w - 1n;
  }
  const dg = gcd(num, t);
  console.log((num / dg).toString() + '/' + (t / dg).toString());
}
solve();
