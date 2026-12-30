'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const s = readStr();

    let totalZ = 0;
    let firstOne = -1;
    let lastOne = -1;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 48) totalZ++;
      else {
        if (firstOne === -1) firstOne = i;
        lastOne = i;
      }
    }

    if (firstOne === -1) {
      print(0);
      continue;
    }

    const leftZ = firstOne;
    const rightZ = n - 1 - lastOne;
    const mid = [];
    let run = 0;
    for (let i = firstOne; i <= lastOne; i++) {
      if (s.charCodeAt(i) === 48) {
        run++;
      } else if (run > 0) {
        mid.push(run);
        run = 0;
      }
    }
    mid.sort((a, b) => b - a);

    const pref = new Int32Array(mid.length + 1);
    for (let i = 0; i < mid.length; i++) pref[i + 1] = pref[i] + mid[i];

    let maxSaved = 0;
    for (let mask = 0; mask < 4; mask++) {
      let cost = 0;
      let saved = 0;
      if (mask & 1) {
        cost++;
        saved += leftZ;
      }
      if (mask & 2) {
        cost++;
        saved += rightZ;
      }
      if (cost <= k) {
        const take = Math.min(mid.length, (k - cost) >> 1);
        saved += pref[take];
        if (saved > maxSaved) maxSaved = saved;
      }
    }

    print(totalZ - maxSaved);
  }
}

solve();
printAll();
