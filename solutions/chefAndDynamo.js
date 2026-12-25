const fs = require('fs');

const buf = Buffer.alloc(1);
function readToken() {
  let s = '';
  let n = 0;
  while (true) {
    n = fs.readSync(0, buf, 0, 1, null);
    if (n === 0) return s;
    const c = buf[0];
    if (c > 32) {
      s += String.fromCharCode(c);
      break;
    }
  }
  while (true) {
    n = fs.readSync(0, buf, 0, 1, null);
    if (n === 0) break;
    const c = buf[0];
    if (c <= 32) break;
    s += String.fromCharCode(c);
  }
  return s;
}

function writeLine(val) {
  fs.writeSync(1, val.toString() + '\n');
}

function solve() {
  const tStr = readToken();
  if (!tStr) return;
  const T = parseInt(tStr, 10);
  for (let t = 0; t < T; t++) {
    const n = parseInt(readToken(), 10);
    const a = BigInt(readToken());
    const m = 10n ** BigInt(n);
    const s = 2n * m + a;
    writeLine(s);
    const b = BigInt(readToken());
    writeLine(m - b);
    const d = BigInt(readToken());
    writeLine(m - d);
    const res = parseInt(readToken(), 10);
    if (res === -1) process.exit(0);
  }
}

solve();
