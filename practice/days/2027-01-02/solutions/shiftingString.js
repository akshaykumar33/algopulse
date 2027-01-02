const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);
const nextStr = () => data[pos++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function gcd(a, b) {
  while (b !== 0n) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const s = nextStr();
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = nextInt() - 1;
    const vis = new Uint8Array(n);
    let ans = 1n;
    for (let i = 0; i < n; i++) {
      if (vis[i]) continue;
      let cur = i;
      const chars = [];
      while (!vis[cur]) {
        vis[cur] = 1;
        chars.push(s[cur]);
        cur = p[cur];
      }
      const len = chars.length;
      let period = len;
      for (let k = 1; k < len; k++) {
        if (len % k !== 0) continue;
        let ok = true;
        for (let j = 0; j < len; j++) {
          if (chars[j] !== chars[(j + k) % len]) {
            ok = false;
            break;
          }
        }
        if (ok) {
          period = k;
          break;
        }
      }
      const pb = BigInt(period);
      ans = (ans / gcd(ans, pb)) * pb;
    }
    print(ans.toString());
  }
}

solve();
printAll();
