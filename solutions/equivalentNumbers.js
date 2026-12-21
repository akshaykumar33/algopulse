'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

const MAX = 1000000;

function solve() {
  const spf = new Int32Array(MAX + 1);
  const lim = Math.floor(Math.sqrt(MAX));
  for (let i = 2; i <= MAX; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i <= lim) {
        for (let j = i * i; j <= MAX; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    let a = nextInt();
    let b = nextInt();
    let ra = -1;
    let rb = -1;
    let ok = true;
    while (a > 1 && b > 1) {
      const p = spf[a];
      if (spf[b] !== p) {
        ok = false;
        break;
      }
      let ca = 0;
      while (a % p === 0) {
        a = (a / p) | 0;
        ca++;
      }
      let cb = 0;
      while (b % p === 0) {
        b = (b / p) | 0;
        cb++;
      }
      if (ra === -1) {
        ra = ca;
        rb = cb;
      } else if (ca * rb !== cb * ra) {
        ok = false;
        break;
      }
    }
    if (a !== 1 || b !== 1) ok = false;
    out[tc] = ok ? 'YES' : 'NO';
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
