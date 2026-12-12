const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const t = input[ptr++];
  const p = input[ptr++];
  const n = t.length;
  const m = p.length;
  const rem = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    rem[readInt() - 1] = i + 1;
  }
  const ok = (mid) => {
    let j = 0;
    for (let i = 0; i < n; i++) {
      if (rem[i] > mid && t.charCodeAt(i) === p.charCodeAt(j)) {
        j++;
        if (j === m) return true;
      }
    }
    return false;
  };
  let lo = 0;
  let hi = n - m;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ok(mid)) lo = mid;
    else hi = mid - 1;
  }
  console.log(lo);
}

solve();
