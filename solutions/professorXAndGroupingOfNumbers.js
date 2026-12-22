const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const n = parseInt(data[ptr++], 10);
  const a = new Int32Array(n + 1);
  let maxA = 2;
  for (let i = 1; i <= n; i++) {
    const v = parseInt(data[ptr++], 10);
    a[i] = v;
    if (v > maxA) maxA = v;
  }
  const spf = new Int32Array(maxA + 1);
  for (let i = 2; i <= maxA; i += 2) spf[i] = 2;
  for (let i = 3; i <= maxA; i += 2) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i <= maxA / i) {
        for (let j = i * i; j <= maxA; j += i * 2) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const par = new Int32Array(n + 1);
  const rnk = new Int8Array(n + 1);
  for (let i = 1; i <= n; i++) par[i] = i;
  let comps = n;

  function find(x) {
    let r = x;
    while (par[r] !== r) r = par[r];
    while (par[x] !== r) {
      const nxt = par[x];
      par[x] = r;
      x = nxt;
    }
    return r;
  }

  function unite(x, y) {
    let rx = find(x);
    let ry = find(y);
    if (rx === ry) return;
    if (rnk[rx] < rnk[ry]) {
      par[rx] = ry;
    } else if (rnk[rx] > rnk[ry]) {
      par[ry] = rx;
    } else {
      par[ry] = rx;
      rnk[rx]++;
    }
    comps--;
  }

  const first = new Int32Array(maxA + 1);
  for (let i = 1; i <= n; i++) {
    let v = a[i];
    while (v > 1) {
      const p = spf[v];
      while (v % p === 0) v = (v / p) | 0;
      const owner = first[p];
      if (owner === 0) first[p] = i;
      else unite(i, owner);
    }
  }
  console.log(comps);
}

solve();
