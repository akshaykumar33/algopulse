const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

function solve() {
  const w = nextInt();
  const h = nextInt();
  const d = nextInt();
  const n = nextInt();
  const s = w + h + 1;
  const stride = s + 1;
  const pref = new Uint32Array((s + 1) * stride);

  for (let i = 0; i < n; i++) {
    const x = nextInt();
    const y = nextInt();
    const c = nextInt();
    const u = x + y + 1;
    const v = x - y + h + 1;
    pref[u * stride + v] += c;
  }

  for (let u = 1; u <= s; u++) {
    const row = u * stride;
    const prev = row - stride;
    for (let v = 1; v <= s; v++) {
      pref[row + v] += pref[prev + v] + pref[row + v - 1] - pref[prev + v - 1];
    }
  }

  let ans = Infinity;
  for (let cx = d; cx <= w - d; cx++) {
    for (let cy = d; cy <= h - d; cy++) {
      const cu = cx + cy + 1;
      const cv = cx - cy + h + 1;
      const u1 = cu - d;
      const u2 = cu + d;
      const v1 = cv - d;
      const v2 = cv + d;
      const sum =
        pref[u2 * stride + v2] -
        pref[(u1 - 1) * stride + v2] -
        pref[u2 * stride + (v1 - 1)] +
        pref[(u1 - 1) * stride + (v1 - 1)];
      if (sum < ans) ans = sum;
    }
  }

  console.log(ans);
}

solve();
