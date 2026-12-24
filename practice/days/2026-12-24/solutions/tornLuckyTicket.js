const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const nextStr = () => data[idx++];

const n = nextInt();
const arr = new Array(n);
const cnt = Array.from({ length: 6 }, () => new Int32Array(46));
for (let i = 0; i < n; i++) {
  const s = nextStr();
  arr[i] = s;
  let sum = 0;
  for (let j = 0; j < s.length; j++) sum += s.charCodeAt(j) - 48;
  cnt[s.length][sum]++;
}

let ans = 0;
for (let i = 0; i < n; i++) {
  const s = arr[i];
  const len = s.length;
  const pref = new Int32Array(len + 1);
  for (let j = 0; j < len; j++) pref[j + 1] = pref[j] + (s.charCodeAt(j) - 48);
  const total = pref[len];
  for (let other = 1; other <= len; other++) {
    if ((len + other) & 1) continue;
    const half = (len + other) >> 1;
    const need1 = 2 * pref[half] - total;
    if (need1 >= 0 && need1 <= 45) ans += cnt[other][need1];
    if (other < len) {
      const rem = len - half;
      const need2 = total - 2 * pref[rem];
      if (need2 >= 0 && need2 <= 45) ans += cnt[other][need2];
    }
  }
}

console.log(ans.toString());
