const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos] - 48);
      pos++;
    }
    return res;
  }
  const n = nextInt();
  if (n === null) return;
  const v = new Int32Array(n);
  const pref1 = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    v[i] = x;
    pref1[i + 1] = pref1[i] + x;
  }
  v.sort();
  const pref2 = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref2[i + 1] = pref2[i] + v[i];
  }
  const m = nextInt();
  const out = new Array(m);
  for (let i = 0; i < m; i++) {
    const type = nextInt();
    const l = nextInt();
    const r = nextInt();
    out[i] = type === 1 ? pref1[r] - pref1[l - 1] : pref2[r] - pref2[l - 1];
  }
  console.log(out.join('\n'));
}

solve();
