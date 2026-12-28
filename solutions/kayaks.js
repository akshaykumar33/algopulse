const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const freq = new Int32Array(51 * 51);
  for (let i = 0; i < n; i++) {
    const w = readInt();
    const p = readInt();
    freq[(w - 50) * 51 + (p - 50)]++;
  }

  const ws = [];
  const ps = [];
  const cs = [];
  for (let w = 0; w <= 50; w++) {
    for (let p = 0; p <= 50; p++) {
      const c = freq[w * 51 + p];
      if (c > 0) {
        ws.push(w + 50);
        ps.push(p + 50);
        cs.push(c);
      }
    }
  }

  const m = ws.length;
  const vals = new Float64Array(m);
  const order = new Int32Array(m);
  for (let i = 0; i < m; i++) order[i] = i;

  const can = (v) => {
    const target = 20 * v;
    for (let i = 0; i < m; i++) vals[i] = ps[i] - v * ws[i];
    order.sort((a, b) => vals[a] - vals[b]);
    let l = 0;
    let r = m - 1;
    let cl = cs[order[l]];
    let cr = cs[order[r]];
    while (l < r) {
      if (vals[order[l]] + vals[order[r]] < target) return false;
      const take = cl < cr ? cl : cr;
      cl -= take;
      cr -= take;
      if (cl === 0) {
        l++;
        if (l === r) {
          cl = cr;
          break;
        }
        cl = cs[order[l]];
      }
      if (cr === 0) {
        r--;
        if (l === r) break;
        cr = cs[order[r]];
      }
    }
    if (l === r && cl > 0 && 2 * vals[order[l]] < target) return false;
    return true;
  };

  let lo = 0;
  let hi = 2;
  for (let it = 0; it < 45; it++) {
    const mid = (lo + hi) * 0.5;
    if (can(mid)) lo = mid;
    else hi = mid;
  }
  print(lo.toFixed(6));
}

solve();
printAll();
