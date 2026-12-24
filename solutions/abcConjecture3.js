const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const s = data[ptr++];

    const prefA = new Int32Array(n);
    let ca = 0;
    for (let i = 0; i < n; i++) {
      prefA[i] = ca;
      if (s.charCodeAt(i) === 97) ca++;
    }

    const sufC = new Int32Array(n);
    let cc = 0;
    for (let i = n - 1; i >= 0; i--) {
      sufC[i] = cc;
      if (s.charCodeAt(i) === 99) cc++;
    }

    const bPos = [];
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 98 && prefA[i] > 0 && sufC[i] > 0) {
        bPos.push(i);
      }
    }

    const k = bPos.length;
    if (k === 0) {
      out.push(0);
      continue;
    }

    let ans = sufC[bPos[0]];
    if (prefA[bPos[k - 1]] < ans) ans = prefA[bPos[k - 1]];
    for (let t = 1; t < k; t++) {
      const cost = prefA[bPos[t - 1]] + sufC[bPos[t]];
      if (cost < ans) ans = cost;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
