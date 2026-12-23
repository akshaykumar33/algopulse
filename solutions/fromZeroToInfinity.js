'use strict';

const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const isVowel = new Uint8Array(26);
isVowel[0] = 1;
isVowel[4] = 1;
isVowel[8] = 1;
isVowel[14] = 1;
isVowel[20] = 1;

function solve() {
  const t = nextInt();
  const limit = Math.log(1e7);
  const out = [];
  const xA = new Int32Array(26);
  const fA = new Int32Array(26);
  const xB = new Int32Array(26);
  const fB = new Int32Array(26);
  const seen = new Int32Array(26);
  let stamp = 0;

  for (let tc = 0; tc < t; tc++) {
    const l = nextInt();
    xA.fill(0);
    fA.fill(0);
    xB.fill(0);
    fB.fill(0);
    let n = 0;
    let m = 0;

    for (let i = 0; i < l; i++) {
      while (pos < len && buf[pos] <= 32) pos++;
      const start = pos;
      while (pos < len && buf[pos] > 32) pos++;
      const slen = pos - start;

      let alice = true;
      let prev1 = 0;
      let prev2 = 0;
      for (let j = 0; j < slen; j++) {
        const c = buf[start + j] - 97;
        const cons = isVowel[c] ? 0 : 1;
        if (cons && (prev1 || prev2)) {
          alice = false;
          break;
        }
        prev2 = prev1;
        prev1 = cons;
      }

      stamp++;
      if (alice) {
        n++;
        for (let j = 0; j < slen; j++) {
          const c = buf[start + j] - 97;
          fA[c]++;
          if (seen[c] !== stamp) {
            seen[c] = stamp;
            xA[c]++;
          }
        }
      } else {
        m++;
        for (let j = 0; j < slen; j++) {
          const c = buf[start + j] - 97;
          fB[c]++;
          if (seen[c] !== stamp) {
            seen[c] = stamp;
            xB[c]++;
          }
        }
      }
    }

    let logR = 0;
    for (let c = 0; c < 26; c++) {
      if (xA[c] > 0) logR += Math.log(xA[c]) - n * Math.log(fA[c]);
      if (xB[c] > 0) logR -= Math.log(xB[c]) - m * Math.log(fB[c]);
    }

    if (logR > limit) {
      out.push('Infinity');
    } else {
      out.push(Math.exp(logR).toFixed(7));
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
