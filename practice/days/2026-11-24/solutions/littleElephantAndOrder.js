const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const next = () => input[idx++];
const readInt = () => parseInt(next(), 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!input.length || !input[0]) return;
  const T = readInt();
  const order7 = [5, 6, 0, 1, 2, 3, 4];
  const order4 = [0, 1, 2, 3];
  for (let t = 0; t < T; t++) {
    const a = next();
    const b = next();
    const ca = new Int32Array(10);
    const cb = new Int32Array(10);
    for (let i = 0; i < a.length; i++) {
      ca[a.charCodeAt(i) - 48]++;
      cb[b.charCodeAt(i) - 48]++;
    }
    let c7 = 0, c4 = 0;
    for (let k = 0; k < 7; k++) {
      const d = order7[k];
      const u1 = Math.min(ca[7], cb[d]);
      ca[7] -= u1; cb[d] -= u1; c7 += u1;
    }
    for (let k = 0; k < 7; k++) {
      const d = order7[k];
      const u2 = Math.min(cb[7], ca[d]);
      cb[7] -= u2; ca[d] -= u2; c7 += u2;
    }
    const u7 = Math.min(ca[7], cb[7]);
    ca[7] -= u7; cb[7] -= u7; c7 += u7;
    for (let k = 0; k < 4; k++) {
      const d = order4[k];
      const v1 = Math.min(ca[4], cb[d]);
      ca[4] -= v1; cb[d] -= v1; c4 += v1;
    }
    for (let k = 0; k < 4; k++) {
      const d = order4[k];
      const v2 = Math.min(cb[4], ca[d]);
      cb[4] -= v2; ca[d] -= v2; c4 += v2;
    }
    const v4 = Math.min(ca[4], cb[4]);
    c4 += v4;
    print('7'.repeat(c7) + '4'.repeat(c4));
  }
}

solve();
printAll();
