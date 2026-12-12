const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const MOD = 1000000007;
  const n = nextInt();
  const c = nextInt();
  const deg = new Int32Array(n + 1);
  for (let i = 0; i < n - 1; i++) {
    const u = nextInt();
    const v = nextInt();
    deg[u]++;
    deg[v]++;
  }
  if (n === 1) {
    print(c % MOD);
    return;
  }
  if (c < 2) {
    print(0);
    return;
  }
  let ans = (c * (c - 1)) % MOD;
  for (let u = 1; u <= n && ans > 0; u++) {
    const d = deg[u];
    for (let j = 2; j <= d; j++) {
      const f = c - j;
      if (f <= 0) {
        ans = 0;
        break;
      }
      ans = (ans * f) % MOD;
    }
  }
  print(ans);
}

solve();
printAll();
