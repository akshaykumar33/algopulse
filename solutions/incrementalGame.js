const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const M = 20;
  const stride = (M + 1) * (M + 1);
  const win = new Uint8Array((M + 1) * stride);
  for (let x = 0; x <= M; x++) {
    for (let y = 0; y <= M; y++) {
      const base = x * stride + y * (M + 1);
      for (let prev = M; prev >= 1; prev--) {
        let canWin = 0;
        for (let m = prev + 1; m <= x; m++) {
          if (!win[(x - m) * stride + y * (M + 1) + m]) {
            canWin = 1;
            break;
          }
        }
        if (!canWin) {
          for (let m = prev + 1; m <= y; m++) {
            if (!win[x * stride + (y - m) * (M + 1) + m]) {
              canWin = 1;
              break;
            }
          }
        }
        win[base + prev] = canWin;
      }
    }
  }
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const x = parseInt(tokens[ptr++], 10);
    const y = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    let aliceWins = false;
    const lx = x < k ? x : k;
    for (let m = 1; m <= lx; m++) {
      if (!win[(x - m) * stride + y * (M + 1) + m]) {
        aliceWins = true;
        break;
      }
    }
    if (!aliceWins) {
      const ly = y < k ? y : k;
      for (let m = 1; m <= ly; m++) {
        if (!win[x * stride + (y - m) * (M + 1) + m]) {
          aliceWins = true;
          break;
        }
      }
    }
    out.push(aliceWins ? 'Alice' : 'Bob');
  }
  console.log(out.join('\n'));
}

solve();
