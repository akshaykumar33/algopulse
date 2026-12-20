const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const n = Number(tokens[idx++]);
  const m = Number(tokens[idx++]);
  const q = Number(tokens[idx++]);
  for (let qi = 0; qi < q; qi++) {
    const s = Number(tokens[idx++]);
    let lo = 1;
    let hi = n;
    let k = n;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const cap = m * mid * (mid + 1) / 2;
      if (cap >= s) {
        k = mid;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
    const maxSum = m * k * (k + 1) / 2;
    let rem = maxSum - s;
    const L = new Int32Array(k);
    L.fill(m);
    const dk = Math.min(m - 1, Math.floor(rem / k));
    L[k - 1] -= dk;
    rem -= dk * k;
    if (rem > 0) {
      L[rem - 1] -= 1;
    }
    out.push('1 ' + k);
    out.push(Array.from(L).join(' '));
  }
}

solve();
console.log(out.join('\n'));
