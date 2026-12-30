'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXV = 1000000000;

function solve() {
  if (!data[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const k = readInt();
    const ev = new Int32Array(k * 4);
    let m = 0;

    const addInterval = (l, r) => {
      if (l <= r) {
        ev[m++] = (l << 1) | 1;
        ev[m++] = (r + 1) << 1;
      }
    };

    for (let i = 0; i < k; i++) {
      const op = readStr();
      const x = readInt();
      const ansStr = readStr();
      const isYes = ansStr.charCodeAt(0) === 89;

      if (op === '<') {
        if (isYes) addInterval(1, x - 1);
        else addInterval(x, MAXV);
      } else if (op === '>') {
        if (isYes) addInterval(x + 1, MAXV);
        else addInterval(1, x);
      } else {
        if (isYes) addInterval(x, x);
        else {
          addInterval(1, x - 1);
          addInterval(x + 1, MAXV);
        }
      }
    }

    const used = ev.subarray(0, m);
    used.sort();

    let cur = 0;
    let best = 0;
    for (let i = 0; i < m; i++) {
      if (used[i] & 1) {
        cur++;
        if (cur > best) best = cur;
      } else {
        cur--;
      }
    }

    print(k - best);
  }
}

solve();
printAll();
