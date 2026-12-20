const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextStr = () => data[ptr++];
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const s = nextStr();
    const n = nextInt();
    const digits = [];
    for (let i = 0; i < n; i++) digits.push(nextInt());
    digits.sort((a, b) => a - b);

    const a = BigInt(s);
    const L = s.length;
    const d1 = digits[0];
    const d2 = digits[n - 1];
    const allowed = new Uint8Array(10);
    for (const d of digits) allowed[d] = 1;

    let allOk = true;
    for (let i = 0; i < L; i++) {
      if (!allowed[s.charCodeAt(i) - 48]) {
        allOk = false;
        break;
      }
    }
    if (allOk) {
      out.push('0');
      continue;
    }

    let best = null;
    const consider = (b) => {
      const diff = a >= b ? a - b : b - a;
      if (best === null || diff < best) best = diff;
    };

    if (L > 1 && d2 > 0) {
      consider(BigInt(String(d2).repeat(L - 1)));
    }
    if (d1 > 0) {
      consider(BigInt(String(d1).repeat(L + 1)));
    } else {
      let firstPos = -1;
      for (const d of digits) {
        if (d > 0) {
          firstPos = d;
          break;
        }
      }
      if (firstPos !== -1) {
        consider(BigInt(String(firstPos) + '0'.repeat(L)));
      }
    }

    for (let i = 0; i < L; i++) {
      const cur = s.charCodeAt(i) - 48;
      let smaller = -1;
      for (let j = n - 1; j >= 0; j--) {
        const d = digits[j];
        if (d < cur && (i > 0 || L === 1 || d > 0)) {
          smaller = d;
          break;
        }
      }
      if (smaller !== -1) {
        const cand = s.slice(0, i) + String(smaller) + String(d2).repeat(L - 1 - i);
        consider(BigInt(cand));
      }
      let larger = -1;
      for (let j = 0; j < n; j++) {
        const d = digits[j];
        if (d > cur) {
          larger = d;
          break;
        }
      }
      if (larger !== -1) {
        const cand = s.slice(0, i) + String(larger) + String(d1).repeat(L - 1 - i);
        consider(BigInt(cand));
      }
      if (!allowed[cur]) break;
    }

    out.push(best.toString());
  }
}

solve();
console.log(out.join('\n'));
