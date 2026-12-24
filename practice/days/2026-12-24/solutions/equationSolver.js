const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const MAXM = 2000005;
const ways = new Int32Array(MAXM).fill(1);
const isComp = new Uint8Array(MAXM);
for (let i = 2; i < MAXM; i++) {
  if (!isComp[i]) {
    for (let j = i; j < MAXM; j += i) {
      isComp[j] = 1;
      ways[j] <<= 1;
    }
  }
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const a = nextInt();
    const b = nextInt();
    const c = nextInt();

    if (a === 0 && c === 0) {
      out.push(b > 0 ? -1 : 0);
      continue;
    }

    if (a === 0) {
      let ans = 0;
      for (let d = 1; d * d <= c; d++) {
        if (c % d === 0) {
          ans += ways[d];
          const d2 = (c / d) | 0;
          if (d2 !== d) ans += ways[d2];
        }
      }
      out.push(ans);
      continue;
    }

    let ans = 0;
    for (let d = 1; d * d <= a; d++) {
      if (a % d === 0) {
        const g1 = d;
        if (g1 > b) {
          const rhs = (a / g1) + c;
          const k = g1 - b;
          if (rhs % k === 0) ans += ways[rhs / k];
        }
        const g2 = a / d;
        if (g2 !== d && g2 > b) {
          const rhs = (a / g2) + c;
          const k = g2 - b;
          if (rhs % k === 0) ans += ways[rhs / k];
        }
      }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
