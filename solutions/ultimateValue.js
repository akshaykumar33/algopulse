const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Float64Array(n);
    let base = 0;
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      if ((i & 1) === 0) base += a[i];
      else base -= a[i];
    }
    let best = 0;
    if (n >= 3) {
      const lastEven = (n - 1) & 1 ? n - 2 : n - 1;
      if (lastEven > 0 && lastEven > best) best = lastEven;
    }
    if (n >= 4) {
      const lastOdd = (n - 1) & 1 ? n - 1 : n - 2;
      if (lastOdd - 1 > best) best = lastOdd - 1;
    }
    let minEvenPlus = Infinity;
    let maxOddMinus = -Infinity;
    for (let i = 0; i < n; i++) {
      if ((i & 1) === 0) {
        const val = 2 * a[i] + i;
        if (val < minEvenPlus) minEvenPlus = val;
        if (maxOddMinus !== -Infinity) {
          const g = maxOddMinus - (2 * a[i] - i);
          if (g > best) best = g;
        }
      } else {
        const val = 2 * a[i] - i;
        if (val > maxOddMinus) maxOddMinus = val;
        if (minEvenPlus !== Infinity) {
          const g = (2 * a[i] + i) - minEvenPlus;
          if (g > best) best = g;
        }
      }
    }
    out.push(String(base + best));
  }
  console.log(out.join('\n'));
}

solve();
