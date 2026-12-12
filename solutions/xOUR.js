const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    const groups = new Map();
    for (let i = 0; i < n; i++) {
      const x = readInt();
      a[i] = x;
      const key = x >>> 2;
      let cnt = groups.get(key);
      if (cnt === undefined) {
        cnt = [0, 0, 0, 0];
        groups.set(key, cnt);
      }
      cnt[x & 3]++;
    }

    const res = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const key = a[i] >>> 2;
      const cnt = groups.get(key);
      let r = 0;
      while (cnt[r] === 0) r++;
      cnt[r]--;
      res[i] = (key << 2) | r;
    }
    print(res.join(' '));
  }
}

solve();
printAll();
