const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const MAX = 10000000;
  const n = readInt();
  const cnt = new Int32Array(MAX + 1);
  for (let i = 0; i < n; i++) {
    cnt[readInt()]++;
  }
  const isComp = new Uint8Array(MAX + 1);
  const pref = new Int32Array(MAX + 1);
  let s2 = 0;
  for (let m = 2; m <= MAX; m += 2) {
    s2 += cnt[m];
    isComp[m] = 1;
  }
  pref[2] = s2;
  for (let i = 3; i <= MAX; i++) {
    pref[i] = pref[i - 1];
    if (!isComp[i]) {
      let sc = 0;
      if (i * i <= MAX) {
        for (let m = i; m <= MAX; m += i) {
          sc += cnt[m];
          isComp[m] = 1;
        }
      } else {
        for (let m = i; m <= MAX; m += i) {
          sc += cnt[m];
        }
      }
      pref[i] += sc;
    }
  }
  const q = readInt();
  for (let i = 0; i < q; i++) {
    const l = readInt();
    let r = readInt();
    if (l > MAX) {
      print(0);
    } else {
      if (r > MAX) r = MAX;
      print(pref[r] - pref[l - 1]);
    }
  }
}

solve();
printAll();
