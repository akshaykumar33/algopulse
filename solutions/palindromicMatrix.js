'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const cnt = new Int32Array(1001);
  for (let i = 0; i < n * n; i++) cnt[parseInt(tokens[ptr++], 10)]++;
  const mat = Array.from({ length: n }, () => new Int32Array(n));
  const half = Math.floor(n / 2);
  let v = 1;
  for (let i = 0; i < half; i++) {
    for (let j = 0; j < half; j++) {
      while (v <= 1000 && cnt[v] < 4) v++;
      if (v > 1000) { console.log('NO'); return; }
      cnt[v] -= 4;
      mat[i][j] = mat[i][n - 1 - j] = mat[n - 1 - i][j] = mat[n - 1 - i][n - 1 - j] = v;
    }
  }
  if (n % 2 === 1) {
    v = 1;
    for (let i = 0; i < half; i++) {
      while (v <= 1000 && cnt[v] < 2) v++;
      if (v > 1000) { console.log('NO'); return; }
      cnt[v] -= 2;
      mat[i][half] = mat[n - 1 - i][half] = v;
    }
    for (let j = 0; j < half; j++) {
      while (v <= 1000 && cnt[v] < 2) v++;
      if (v > 1000) { console.log('NO'); return; }
      cnt[v] -= 2;
      mat[half][j] = mat[half][n - 1 - j] = v;
    }
    let center = -1;
    for (let k = 1; k <= 1000; k++) {
      if (cnt[k] === 1) { center = k; break; }
    }
    if (center === -1) { console.log('NO'); return; }
    mat[half][half] = center;
  }
  const out = ['YES'];
  for (let i = 0; i < n; i++) out.push(Array.from(mat[i]).join(' '));
  console.log(out.join('\n'));
}

solve();
