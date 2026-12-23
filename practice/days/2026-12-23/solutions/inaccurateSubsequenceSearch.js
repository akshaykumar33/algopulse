const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const freqB = new Int32Array(1000001);
const freqW = new Int32Array(1000001);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const k = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(m);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < m; i++) {
      const v = nextInt();
      b[i] = v;
      freqB[v]++;
    }
    let match = 0;
    for (let i = 0; i < m; i++) {
      const v = a[i];
      if (freqW[v] < freqB[v]) match++;
      freqW[v]++;
    }
    let ans = match >= k ? 1 : 0;
    for (let i = m; i < n; i++) {
      const rem = a[i - m];
      freqW[rem]--;
      if (freqW[rem] < freqB[rem]) match--;
      const add = a[i];
      if (freqW[add] < freqB[add]) match++;
      freqW[add]++;
      if (match >= k) ans++;
    }
    for (let i = 0; i < n; i++) freqW[a[i]] = 0;
    for (let i = 0; i < m; i++) freqB[b[i]] = 0;
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
