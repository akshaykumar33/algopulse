const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const vals = new Int32Array(n);
    const idxs = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      vals[i] = readInt();
      idxs[i] = i;
    }
    idxs.sort((a, b) => vals[a] - vals[b]);
    const cnt = new Int32Array(m);
    let covered = 0;
    let l = 0;
    let ans = 2147483647;
    for (let r = 0; r < n; r++) {
      const cR = idxs[r] % m;
      if (cnt[cR] === 0) covered++;
      cnt[cR]++;
      while (covered === m) {
        const diff = vals[idxs[r]] - vals[idxs[l]];
        if (diff < ans) ans = diff;
        const cL = idxs[l] % m;
        cnt[cL]--;
        if (cnt[cL] === 0) covered--;
        l++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
