const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const pref = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      pref[i] = (pref[i - 1] + (readInt() % k)) % k;
    }
    const cnt = new Int32Array(k);
    let ans = 0;
    for (let j = k + 1; j <= n; j++) {
      cnt[pref[j - k - 1]]++;
      ans += cnt[pref[j]];
    }
    print(ans);
  }
}

solve();
printAll();
