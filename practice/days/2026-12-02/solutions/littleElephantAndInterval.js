const fs = require('fs');

function cntValid(n) {
  if (n < 10n) return n;
  const s = n.toString();
  let res = 9n + n / 10n - 1n;
  if (BigInt(s[s.length - 1]) >= BigInt(s[0])) res += 1n;
  return res;
}

function solve() {
  const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (toks.length < 2) return;
  const l = BigInt(toks[0]);
  const r = BigInt(toks[1]);
  console.log((cntValid(r) - cntValid(l - 1n)).toString());
}

solve();
