const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let pos = 0;

function mergeCovered(intervals) {
  if (intervals.length === 0) return 0;
  intervals.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  let total = 0;
  let cl = intervals[0][0];
  let cr = intervals[0][1];
  for (let i = 1; i < intervals.length; i++) {
    const l = intervals[i][0];
    const r = intervals[i][1];
    if (l <= cr + 1) {
      if (r > cr) cr = r;
    } else {
      total += cr - cl + 1;
      cl = l;
      cr = r;
    }
  }
  total += cr - cl + 1;
  return total;
}

const out = [];

function solve() {
  const n = parseInt(data[pos++], 10);
  const hSegs = [[0, 0, 0]];
  const vSegs = [[0, 0, 0]];
  let x = 0;
  let y = 0;

  for (let i = 0; i < n; i++) {
    const dir = data[pos++];
    const dist = parseInt(data[pos++], 10);
    if (dir === 'R' || dir === 'L') {
      const nx = dir === 'R' ? x + dist : x - dist;
      const x1 = x < nx ? x : nx;
      const x2 = x > nx ? x : nx;
      const ivs = [];
      for (let j = 0; j < hSegs.length; j++) {
        const s = hSegs[j];
        if (s[0] === y) {
          const l = x1 > s[1] ? x1 : s[1];
          const r = x2 < s[2] ? x2 : s[2];
          if (l <= r) ivs.push([l, r]);
        }
      }
      for (let j = 0; j < vSegs.length; j++) {
        const s = vSegs[j];
        if (s[0] >= x1 && s[0] <= x2 && s[1] <= y && y <= s[2]) {
          ivs.push([s[0], s[0]]);
        }
      }
      const covered = mergeCovered(ivs);
      out.push(x2 - x1 + 1 - covered);
      hSegs.push([y, x1, x2]);
      x = nx;
    } else {
      const ny = dir === 'U' ? y + dist : y - dist;
      const y1 = y < ny ? y : ny;
      const y2 = y > ny ? y : ny;
      const ivs = [];
      for (let j = 0; j < vSegs.length; j++) {
        const s = vSegs[j];
        if (s[0] === x) {
          const l = y1 > s[1] ? y1 : s[1];
          const r = y2 < s[2] ? y2 : s[2];
          if (l <= r) ivs.push([l, r]);
        }
      }
      for (let j = 0; j < hSegs.length; j++) {
        const s = hSegs[j];
        if (s[0] >= y1 && s[0] <= y2 && s[1] <= x && x <= s[2]) {
          ivs.push([s[0], s[0]]);
        }
      }
      const covered = mergeCovered(ivs);
      out.push(y2 - y1 + 1 - covered);
      vSegs.push([x, y1, y2]);
      y = ny;
    }
  }
}

solve();
console.log(out.join('\n'));
