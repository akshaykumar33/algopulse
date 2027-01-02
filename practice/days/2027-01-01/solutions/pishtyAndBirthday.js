const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextToken() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  const start = idx;
  while (idx < len && data.charCodeAt(idx) > 32) idx++;
  return data.slice(start, idx);
}

function nextInt() {
  return parseInt(nextToken(), 10);
}

function readMask() {
  let mask = 0;
  for (let r = 0; r < 4; r++) {
    const row = nextToken();
    for (let c = 0; c < 4; c++) {
      if (row.charCodeAt(c) === 49) {
        mask |= 1 << (r * 4 + c);
      }
    }
  }
  return mask;
}

const rects = [];
for (let r1 = 0; r1 < 4; r1++) {
  for (let r2 = r1; r2 < 4; r2++) {
    for (let c1 = 0; c1 < 4; c1++) {
      for (let c2 = c1; c2 < 4; c2++) {
        let m = 0;
        for (let r = r1; r <= r2; r++) {
          for (let c = c1; c <= c2; c++) {
            m |= 1 << (r * 4 + c);
          }
        }
        rects.push(m);
      }
    }
  }
}

const sg = new Uint8Array(65536);
const seen = new Int32Array(128);
const numRects = rects.length;
for (let mask = 1; mask < 65536; mask++) {
  for (let i = 0; i < numRects; i++) {
    const r = rects[i];
    if ((mask & r) === r) {
      seen[sg[mask ^ r]] = mask;
    }
  }
  let g = 0;
  while (seen[g] === mask) g++;
  sg[mask] = g;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const m = nextInt();
    const bit = new Int32Array(n + 1);
    const arr = new Uint8Array(n + 1);

    function update(pos, val) {
      for (let i = pos; i <= n; i += i & -i) {
        bit[i] ^= val;
      }
    }

    function query(pos) {
      let res = 0;
      for (let i = pos; i > 0; i -= i & -i) {
        res ^= bit[i];
      }
      return res;
    }

    for (let i = 1; i <= n; i++) {
      const g = sg[readMask()];
      arr[i] = g;
      if (g) update(i, g);
    }

    for (let i = 0; i < m; i++) {
      const type = nextInt();
      if (type === 1) {
        const l = nextInt();
        const r = nextInt();
        const x = query(r) ^ query(l - 1);
        out.push(x > 0 ? 'Pishty' : 'Lotsy');
      } else {
        const pos = nextInt();
        const g = sg[readMask()];
        const diff = arr[pos] ^ g;
        if (diff) {
          arr[pos] = g;
          update(pos, diff);
        }
      }
    }
  }
}

solve();
console.log(out.join('\n'));
