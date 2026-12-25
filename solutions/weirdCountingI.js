const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  const maxN = 200005;
  const pow2 = new Int32Array(maxN);
  pow2[0] = 1;
  for (let i = 1; i < maxN; i++) {
    const v = pow2[i - 1] << 1;
    pow2[i] = v >= MOD ? v - MOD : v;
  }

  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n + 1);
    const inDeg = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      const v = readInt();
      a[i] = v;
      inDeg[v]++;
    }
    const state = new Uint8Array(n + 1);
    let eligible = 0;
    for (let i = 1; i <= n; i++) {
      if (inDeg[i] > 0 && a[i] !== i) eligible++;
    }
    let ans = 1;
    let pureCycleSum = 0;
    const path = [];
    for (let i = 1; i <= n; i++) {
      if (state[i] !== 0) continue;
      let u = i;
      path.length = 0;
      while (state[u] === 0) {
        state[u] = 1;
        path.push(u);
        u = a[u];
      }
      if (state[u] === 1) {
        let len = 0;
        let pure = true;
        let cur = u;
        do {
          len++;
          if (inDeg[cur] !== 1) pure = false;
          cur = a[cur];
        } while (cur !== u);
        if (pure && len >= 2) {
          pureCycleSum += len;
          let ways = pow2[len] - 1;
          if (ways < 0) ways += MOD;
          ans = Number((BigInt(ans) * BigInt(ways)) % BigInt(MOD));
        }
      }
      for (let j = 0; j < path.length; j++) state[path[j]] = 2;
    }
    ans = Number((BigInt(ans) * BigInt(pow2[eligible - pureCycleSum])) % BigInt(MOD));
    print(ans);
  }
}

solve();
printAll();
