const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readLine = () => data[idx++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const fact = new Array(20);
fact[0] = 1n;
for (let i = 1; i <= 19; i++) fact[i] = fact[i - 1] * BigInt(i);

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  const cnt = new Int32Array(10);
  for (let t = 0; t < T; t++) {
    const s = readLine();
    const n = s.length;
    cnt.fill(0);
    for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 48]++;
    let rank = 1n;
    for (let i = 0; i < n; i++) {
      const cur = s.charCodeAt(i) - 48;
      let denom = 1n;
      for (let d = 0; d < 10; d++) {
        if (cnt[d] > 1) denom *= fact[cnt[d]];
      }
      const remFact = fact[n - 1 - i];
      for (let d = 0; d < cur; d++) {
        if (cnt[d] > 0) {
          rank += (remFact * BigInt(cnt[d])) / denom;
        }
      }
      cnt[cur]--;
    }
    print(rank.toString());
  }
}

solve();
printAll();
