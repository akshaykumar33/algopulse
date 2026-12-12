const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const pMax = new Int32Array(n);
    const recs = [];
    let mx = 0;
    let baseWait = 0;
    let bestSave = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      if (v > mx) {
        mx = v;
        recs.push(i);
      }
      pMax[i] = mx;
      const w = mx - v;
      baseWait += w;
      if (w > bestSave) bestSave = w;
    }
    const rLen = recs.length;
    for (let t = 0; t < rLen; t++) {
      const k = recs[t];
      const nextR = t + 1 < rLen ? recs[t + 1] : n;
      let cur = k === 0 ? 0 : pMax[k - 1];
      let save = 0;
      const ak = a[k];
      for (let i = k + 1; i < nextR; i++) {
        if (a[i] > cur) cur = a[i];
        save += ak - cur;
      }
      if (save > bestSave) bestSave = save;
    }
    print(baseWait - bestSave);
  }
}

solve();
printAll();
