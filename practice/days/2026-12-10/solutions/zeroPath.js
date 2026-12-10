const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let neg = false;
  if (pos < buf.length && buf[pos] === 45) {
    neg = true;
    pos++;
  }
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return neg ? -res : res;
}

function solve() {
  if (buf.length === 0) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    if (((n + m - 1) & 1) === 1) {
      const total = n * m;
      for (let i = 0; i < total; i++) nextInt();
      out.push('NO');
      continue;
    }
    const mn = new Int32Array(m);
    const mx = new Int32Array(m);
    const v00 = nextInt();
    mn[0] = v00;
    mx[0] = v00;
    for (let j = 1; j < m; j++) {
      const v = nextInt();
      mn[j] = mn[j - 1] + v;
      mx[j] = mx[j - 1] + v;
    }
    for (let i = 1; i < n; i++) {
      const v0 = nextInt();
      mn[0] += v0;
      mx[0] += v0;
      for (let j = 1; j < m; j++) {
        const v = nextInt();
        mn[j] = (mn[j] < mn[j - 1] ? mn[j] : mn[j - 1]) + v;
        mx[j] = (mx[j] > mx[j - 1] ? mx[j] : mx[j - 1]) + v;
      }
    }
    out.push(mn[m - 1] <= 0 && mx[m - 1] >= 0 ? 'YES' : 'NO');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
