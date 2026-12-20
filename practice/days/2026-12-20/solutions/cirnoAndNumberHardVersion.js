const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function absDiff(a, b) {
  return a >= b ? a - b : b - a;
}

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const aStr = data[ptr++];
    const a = BigInt(aStr);
    const n = Number(data[ptr++]);
    const d = new Array(n);
    const has = new Uint8Array(10);
    for (let i = 0; i < n; i++) {
      const v = Number(data[ptr++]);
      d[i] = v;
      has[v] = 1;
    }
    const minD = d[0];
    const maxD = d[n - 1];
    let minPos = -1;
    for (let i = 0; i < n; i++) {
      if (d[i] > 0) {
        minPos = d[i];
        break;
      }
    }
    if (minPos === -1) {
      out.push(aStr);
      continue;
    }
    let best = absDiff(a, BigInt(minD));
    const upd = (cand) => {
      const df = absDiff(a, cand);
      if (df < best) best = df;
    };
    const len = aStr.length;
    if (len >= 2) {
      upd(BigInt(String(maxD).repeat(len - 1)));
    }
    upd(BigInt(String(minPos) + String(minD).repeat(len)));
    let pref = '';
    let allIn = true;
    for (let i = 0; i < len; i++) {
      const cur = aStr.charCodeAt(i) - 48;
      const rem = len - 1 - i;
      let lo = -1;
      let hi = -1;
      for (let j = 0; j < n; j++) {
        if (d[j] < cur) lo = d[j];
        else if (d[j] > cur && hi === -1) hi = d[j];
      }
      if (lo !== -1 && (i > 0 || lo > 0 || len === 1)) {
        upd(BigInt(pref + String(lo) + String(maxD).repeat(rem)));
      }
      if (hi !== -1) {
        upd(BigInt(pref + String(hi) + String(minD).repeat(rem)));
      }
      if (has[cur] === 0) {
        allIn = false;
        break;
      }
      pref += aStr[i];
    }
    if (allIn) best = 0n;
    out.push(best.toString());
  }
  console.log(out.join('\n'));
}

solve();
