const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const l = new Int32Array(n);
  const r = new Int32Array(n);
  const c = new Int32Array(n);
  for (let i = 0; i < n; i++) l[i] = nextInt();
  for (let i = 0; i < n; i++) r[i] = nextInt();
  for (let i = 0; i < n; i++) c[i] = nextInt();
  l.sort();
  r.sort();
  c.sort();
  const lens = new Int32Array(n);
  const st = new Int32Array(n);
  let top = 0;
  let li = 0;
  let ri = 0;
  for (let i = 0; i < n; i++) {
    while (li < n && l[li] < r[i]) {
      st[top++] = l[li++];
    }
    lens[ri++] = r[i] - st[--top];
  }
  lens.sort();
  let ans = 0n;
  for (let i = 0; i < n; i++) {
    ans += BigInt(lens[i]) * BigInt(c[n - 1 - i]);
  }
  out.push(ans.toString());
}

console.log(out.join('\n'));
