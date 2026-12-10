const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const n = nextInt();
  const m = nextInt();
  const k = nextInt();
  const pref = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) {
    pref[i] = pref[i - 1] + nextInt();
  }
  const w = new Float64Array(n + 1);
  for (let i = m; i <= n; i++) {
    w[i] = pref[i] - pref[i - m];
  }

  let prev = new Float64Array(n + 1);
  let cur = new Float64Array(n + 1);

  for (let j = 1; j <= k; j++) {
    const start = j * m;
    cur[start - 1] = 0;
    for (let i = start; i <= n; i++) {
      const a = cur[i - 1];
      const b = prev[i - m] + w[i];
      cur[i] = a > b ? a : b;
    }
    const tmp = prev;
    prev = cur;
    cur = tmp;
  }

  process.stdout.write(prev[n] + '\n');
}

solve();
