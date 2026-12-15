'use strict';

const fs = require('fs');

function validDate(d, m, y) {
  if (m < 1 || m > 12 || d < 1 || y < 1 || y > 99) return false;
  const md = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let lim = md[m];
  if (m === 2 && y % 4 === 0) lim = 29;
  return d <= lim;
}

function atLeast18(bd, bm, by, fd, fm, fy) {
  const y18 = by + 18;
  if (y18 !== fy) return y18 < fy;
  if (bm !== fm) return bm < fm;
  return bd <= fd;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const f = tokens[0].split('.').map(Number);
  const b = tokens[1].split('.').map(Number);
  const perms = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0]
  ];
  for (let i = 0; i < perms.length; i++) {
    const p = perms[i];
    const bd = b[p[0]];
    const bm = b[p[1]];
    const by = b[p[2]];
    if (validDate(bd, bm, by) && atLeast18(bd, bm, by, f[0], f[1], f[2])) {
      console.log('YES');
      return;
    }
  }
  console.log('NO');
}

solve();
