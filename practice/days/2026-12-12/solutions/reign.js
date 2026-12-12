const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let neg = false;
  if (ptr < len && buf.charCodeAt(ptr) === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return neg ? -res : res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const arr = new Float64Array(n);
    const pref = new Float64Array(n);
    let cur = 0;
    let best = -1e18;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      arr[i] = v;
      cur = i === 0 ? v : Math.max(v, cur + v);
      if (cur > best) best = cur;
      pref[i] = best;
    }
    let ans = -1e18;
    let sCur = 0;
    let sBest = -1e18;
    for (let i = n - 1; i >= k + 1; i--) {
      const v = arr[i];
      sCur = i === n - 1 ? v : Math.max(v, sCur + v);
      if (sCur > sBest) sBest = sCur;
      const tot = pref[i - k - 1] + sBest;
      if (tot > ans) ans = tot;
    }
    print(ans);
  }
}

solve();
printAll();
