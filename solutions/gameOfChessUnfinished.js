const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function parsePos(s) {
  return [s.charCodeAt(1) - 49, s.charCodeAt(0) - 97];
}

function between(ar, ac, br, bc, pr, pc) {
  if (ar === br && pr === ar) {
    return (ac < pc && pc < bc) || (bc < pc && pc < ac);
  }
  if (ac === bc && pc === ac) {
    return (ar < pr && pr < br) || (br < pr && pr < ar);
  }
  return false;
}

function solve() {
  if (ptr >= tokens.length) return;
  const r1 = parsePos(tokens[ptr++]);
  const r2 = parsePos(tokens[ptr++]);
  const wk = parsePos(tokens[ptr++]);
  const bk = parsePos(tokens[ptr++]);

  function attacked(tr, tc) {
    if (Math.max(Math.abs(wk[0] - tr), Math.abs(wk[1] - tc)) <= 1) return true;
    const rooks = [r1, r2];
    for (let i = 0; i < 2; i++) {
      const r = rooks[i];
      if (r[0] === tr && r[1] === tc) continue;
      if (r[0] !== tr && r[1] !== tc) continue;
      if (between(r[0], r[1], tr, tc, wk[0], wk[1])) continue;
      const other = rooks[1 - i];
      if (!(other[0] === tr && other[1] === tc) && between(r[0], r[1], tr, tc, other[0], other[1])) continue;
      return true;
    }
    return false;
  }

  if (!attacked(bk[0], bk[1])) {
    console.log('OTHER');
    return;
  }
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = bk[0] + dr;
      const nc = bk[1] + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        if (!attacked(nr, nc)) {
          console.log('OTHER');
          return;
        }
      }
    }
  }
  console.log('CHECKMATE');
}

solve();
