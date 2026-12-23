const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextBigInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let neg = false;
  if (idx < len && data.charCodeAt(idx) === 45) {
    neg = true;
    idx++;
  }
  let num = 0n;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10n + BigInt(c - 48);
    idx++;
  }
  return neg ? -num : num;
}

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const k = nextInt();
    const piles = new Array(k);
    let maxLen = 0;
    for (let i = 0; i < k; i++) {
      const m = nextInt();
      const arr = new Array(m);
      for (let j = 0; j < m; j++) arr[j] = nextBigInt();
      arr.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
      const uniq = [];
      for (let j = 0; j < m; j++) {
        if (j === 0 || arr[j] !== arr[j - 1]) uniq.push(arr[j]);
      }
      piles[i] = uniq;
      if (uniq.length > maxLen) maxLen = uniq.length;
    }
    const shift = BigInt(maxLen + 2);
    const unit = 1n << shift;
    let total = 0n;
    for (let i = 0; i < k; i++) {
      const u = piles[i];
      if (u.length === 0) continue;
      let val = 0n;
      const firstPar = (u[0] & 1n) === 0n;
      let switched = false;
      let step = 0n;
      for (let j = 0; j < u.length; j++) {
        const isEven = (u[j] & 1n) === 0n;
        if (!switched) {
          if (isEven === firstPar) {
            val += isEven ? unit : -unit;
          } else {
            switched = true;
            step = 1n;
            const add = 1n << (shift - step);
            val += isEven ? add : -add;
          }
        } else {
          step++;
          const add = 1n << (shift - step);
          val += isEven ? add : -add;
        }
      }
      total += val;
    }
    if (total > 0n) out.push('EVEN');
    else if (total < 0n) out.push('ODD');
    else out.push("DON'T PLAY");
  }
  console.log(out.join('\n'));
}

solve();
