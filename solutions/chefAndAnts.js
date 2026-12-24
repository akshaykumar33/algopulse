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
    const lines = new Array(n);
    const freq = new Map();
    for (let i = 0; i < n; i++) {
      const m = nextInt();
      const arr = new Int32Array(m);
      for (let j = 0; j < m; j++) {
        const x = nextInt();
        arr[j] = x;
        const ax = x < 0 ? -x : x;
        freq.set(ax, (freq.get(ax) || 0) + 1);
      }
      lines[i] = arr;
    }

    let ans = 0;
    for (const v of freq.values()) {
      if (v >= 2) ans++;
    }

    for (let i = 0; i < n; i++) {
      const arr = lines[i];
      const m = arr.length;
      let negEnd = 0;
      while (negEnd < m && arr[negEnd] < 0) negEnd++;
      const posStart = negEnd;

      let p = posStart;
      for (let j = negEnd - 1; j >= 0; j--) {
        const ax = -arr[j];
        while (p < m && arr[p] <= ax) p++;
        if (freq.get(ax) >= 2) {
          ans += j;
        } else {
          ans += m - p;
        }
      }

      let q = negEnd - 1;
      for (let j = posStart; j < m; j++) {
        const ax = arr[j];
        while (q >= 0 && -arr[q] <= ax) q--;
        if (freq.get(ax) >= 2) {
          ans += m - 1 - j;
        } else {
          ans += q + 1;
        }
      }
    }

    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
