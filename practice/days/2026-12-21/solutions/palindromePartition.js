'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);
const nextStr = () => data[ptr++];

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const s = nextStr();
    const m = n * 2;
    let same = true;
    const ch0 = s.charCodeAt(0);
    for (let i = 1; i < m; i++) {
      if (s.charCodeAt(i) !== ch0) {
        same = false;
        break;
      }
    }
    if (same) {
      out.push('-1');
      continue;
    }
    let isPalAll = true;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) !== s.charCodeAt(m - 1 - i)) {
        isPalAll = false;
        break;
      }
    }
    if (!isPalAll) {
      out.push('1\n' + m);
      continue;
    }
    const d1 = new Int32Array(m);
    let l = 0;
    let r = -1;
    for (let i = 0; i < m; i++) {
      let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
      while (i - k >= 0 && i + k < m && s.charCodeAt(i - k) === s.charCodeAt(i + k)) k++;
      d1[i] = k--;
      if (i + k > r) {
        l = i - k;
        r = i + k;
      }
    }
    const d2 = new Int32Array(m);
    l = 0;
    r = -1;
    for (let i = 0; i < m; i++) {
      let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
      while (i - k - 1 >= 0 && i + k < m && s.charCodeAt(i - k - 1) === s.charCodeAt(i + k)) k++;
      d2[i] = k--;
      if (i + k > r) {
        l = i - k - 1;
        r = i + k;
      }
    }
    const isPal = (a, b) => {
      const len = b - a + 1;
      const mid = (a + b + 1) >> 1;
      if ((len & 1) === 1) return d1[mid] * 2 - 1 >= len;
      return d2[mid] * 2 >= len;
    };
    let found = -1;
    for (let i = 1; i < m - 2; i++) {
      if (!isPal(0, i) && !isPal(i + 1, m - 1)) {
        found = i + 1;
        break;
      }
    }
    if (found !== -1) {
      out.push('2\n' + found + ' ' + (m - found));
    } else {
      out.push('-1');
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
