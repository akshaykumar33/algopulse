const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function comb(n, r) {
  if (r < 0 || r > n) return 0;
  let res = 1;
  for (let i = 1; i <= r; i++) {
    res = (res * (n - r + i)) / i;
  }
  return res;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const a = new Array(11);
    for (let i = 0; i < 11; i++) {
      a[i] = parseInt(input[ptr++], 10);
    }
    const k = parseInt(input[ptr++], 10);
    a.sort((x, y) => y - x);
    const val = a[k - 1];
    let total = 0;
    let need = 0;
    for (let i = 0; i < 11; i++) {
      if (a[i] === val) {
        total++;
        if (i < k) need++;
      }
    }
    out.push(String(comb(total, need)));
  }
  console.log(out.join('\n'));
}

solve();
