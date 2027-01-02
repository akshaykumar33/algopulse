const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);
const nextStr = () => data[idx++];

const cnt = new Int32Array(26);
const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const s = nextStr();
    cnt.fill(0);
    for (let i = 0; i < n; i++) {
      cnt[s.charCodeAt(i) - 97]++;
    }
    let pairs = 0;
    let odds = 0;
    for (let i = 0; i < 26; i++) {
      pairs += (cnt[i] / 2) | 0;
      odds += cnt[i] & 1;
    }
    let ans = 2 * ((pairs / k) | 0);
    const rem = odds + 2 * (pairs % k);
    if (rem >= k) ans++;
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
