const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);
const nextBigInt = () => BigInt(data[ptr++]);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const s = nextBigInt();
    const m = nextBigInt();
    const lowbit = m & -m;
    if (s % lowbit !== 0n) {
      out.push('-1');
      continue;
    }
    const bits = [];
    for (let b = 60n; b >= 0n; b--) {
      const val = 1n << b;
      if (m & val) bits.push(val);
    }

    const can = (k) => {
      let rem = s;
      for (let i = 0; i < bits.length; i++) {
        const val = bits[i];
        if (rem >= val) {
          let take = rem / val;
          if (take > k) take = k;
          rem -= take * val;
          if (rem === 0n) return true;
        }
      }
      return rem === 0n;
    };

    let lo = 1n;
    let hi = s / lowbit;
    while (lo < hi) {
      const mid = (lo + hi) >> 1n;
      if (can(mid)) hi = mid;
      else lo = mid + 1n;
    }
    out.push(lo.toString());
  }
}

solve();
console.log(out.join('\n'));
