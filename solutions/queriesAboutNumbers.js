const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const N = readInt();
  const Q = readInt();
  const primes = [];
  const exps = [];
  let tmp = N;
  let totalDiv = 1;
  for (let p = 2; p * p <= tmp; p++) {
    if (tmp % p === 0) {
      let e = 0;
      while (tmp % p === 0) {
        tmp /= p;
        e++;
      }
      primes.push(p);
      exps.push(e);
      totalDiv *= (e + 1);
    }
  }
  if (tmp > 1) {
    primes.push(tmp);
    exps.push(1);
    totalDiv *= 2;
  }
  const m = primes.length;
  for (let q = 0; q < Q; q++) {
    const t = readInt();
    const K = readInt();
    if (t === 1) {
      let k = K;
      let ans = 1;
      for (let i = 0; i < m; i++) {
        const p = primes[i];
        const e = exps[i];
        let cnt = 0;
        while (cnt < e && k % p === 0) {
          k /= p;
          cnt++;
        }
        ans *= (cnt + 1);
      }
      print(ans);
    } else {
      let ans2 = 0;
      if (N % K === 0) {
        let k = K;
        ans2 = 1;
        for (let i = 0; i < m; i++) {
          const p = primes[i];
          const e = exps[i];
          let cnt = 0;
          while (cnt < e && k % p === 0) {
            k /= p;
            cnt++;
          }
          ans2 *= (e - cnt + 1);
        }
      }
      print(t === 2 ? ans2 : totalDiv - ans2);
    }
  }
}

solve();
printAll();
