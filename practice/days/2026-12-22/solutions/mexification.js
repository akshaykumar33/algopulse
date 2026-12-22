const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function step(a, n, freq) {
  for (let i = 0; i <= n + 1; i++) freq[i] = 0;
  for (let i = 0; i < n; i++) {
    const v = a[i];
    if (v <= n) freq[v]++;
  }
  let m = 0;
  while (freq[m] > 0) m++;
  for (let i = 0; i < n; i++) {
    const v = a[i];
    if (v < m && freq[v] === 1) continue;
    a[i] = m;
  }
}

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  const freq = new Int32Array(200005);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const ops = k <= 2 ? k : 2 + ((k - 2) & 1);
    for (let i = 0; i < ops; i++) step(a, n, freq);
    let sum = 0;
    for (let i = 0; i < n; i++) sum += a[i];
    out.push(String(sum));
  }
  console.log(out.join('\n'));
}

solve();
