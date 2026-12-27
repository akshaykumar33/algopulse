const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const cases = new Array(T);
  let maxN = 0;
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n > maxN) maxN = n;
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    cases[t] = a;
  }

  const spf = new Int32Array(maxN + 1);
  for (let i = 2; i <= maxN; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= maxN) {
        for (let j = i * i; j <= maxN; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }

  const cnt = new Int32Array(maxN + 1);
  for (let t = 0; t < T; t++) {
    const a = cases[t];
    const n = a.length;
    const uniq = [];
    for (let i = 0; i < n; i++) {
      const v = a[i];
      if (cnt[v] === 0) uniq.push(v);
      cnt[v]++;
    }

    let ans = 0;
    let seenPrimes = 0;
    for (let i = 0; i < uniq.length; i++) {
      const v = uniq[i];
      const c = cnt[v];
      const p = spf[v];
      if (p === v) {
        ans += c * seenPrimes;
        seenPrimes += c;
      } else {
        const q = v / p;
        if (spf[q] === q) {
          ans += (c * (c + 1)) / 2;
          if (p === q) {
            ans += c * cnt[p];
          } else {
            ans += c * (cnt[p] + cnt[q]);
          }
        }
      }
    }

    for (let i = 0; i < uniq.length; i++) cnt[uniq[i]] = 0;
    print(ans);
  }
}

solve();
printAll();
