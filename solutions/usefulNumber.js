const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX = 100000;
const omega = new Uint8Array(MAX + 1);
for (let i = 2; i <= MAX; i++) {
  if (omega[i] === 0) {
    for (let j = i; j <= MAX; j += i) {
      omega[j]++;
    }
  }
}

function solve() {
  const T = nextInt();
  const freq = new Int32Array(MAX + 1);
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let maxA = 1;
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      arr[i] = v;
      freq[v]++;
      if (v > maxA) maxA = v;
    }
    let ans = 0;
    for (let d = 2; d <= maxA; d++) {
      const w = omega[d];
      let cnt = 0;
      for (let m = d; m <= maxA; m += d) {
        cnt += freq[m];
      }
      const val = w * cnt;
      if (val > ans) ans = val;
    }
    for (let i = 0; i < n; i++) {
      freq[arr[i]] = 0;
    }
    print(ans);
  }
}

solve();
printAll();
