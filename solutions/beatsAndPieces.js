const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function rev(arr, l, r) {
  while (l < r) {
    const t = arr[l];
    arr[l] = arr[r];
    arr[r] = t;
    l++;
    r--;
  }
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const m = Number(input[ptr++]);
    const a = new Array(n);
    const b = new Array(n);
    for (let i = 0; i < n; i++) {
      const v = Number(input[ptr++]);
      a[i] = v;
      b[i] = v;
    }
    const ls = new Int32Array(m);
    const rs = new Int32Array(m);
    for (let i = 0; i < m; i++) {
      ls[i] = Number(input[ptr++]) - 1;
      rs[i] = Number(input[ptr++]) - 1;
      rev(b, ls[i], rs[i]);
    }
    const used = new Uint8Array(m);
    let good = 0;
    let total = 0;

    function dfs(depth) {
      if (depth === m) {
        total++;
        let ok = true;
        for (let i = 0; i < n; i++) {
          if (a[i] !== b[i]) {
            ok = false;
            break;
          }
        }
        if (ok) good++;
        return;
      }
      for (let i = 0; i < m; i++) {
        if (used[i]) continue;
        used[i] = 1;
        rev(a, ls[i], rs[i]);
        dfs(depth + 1);
        rev(a, ls[i], rs[i]);
        used[i] = 0;
      }
    }

    dfs(0);
    const g = gcd(good, total);
    out.push((good / g) + '/' + (total / g));
  }
  console.log(out.join('\n'));
}

solve();
