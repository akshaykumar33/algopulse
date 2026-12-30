'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readIntArray = (n) => {
  const arr = new Float64Array(n);
  for (let i = 0; i < n; i++) arr[i] = Number(data[ptr++]);
  return arr;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray(n);
    const can = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const okL = i === 0 || a[i - 1] > a[i];
      const okR = i === n - 1 || a[i + 1] > a[i];
      if (okL && okR) can[i] = 1;
    }

    const NEG = -1e18;
    let d0 = 0;
    let d1 = NEG;
    let d2 = can[0] ? a[0] : NEG;

    const par = new Int8Array(n * 3);

    for (let i = 1; i < n; i++) {
      let nd0 = NEG;
      let nd1 = NEG;
      let nd2 = NEG;
      let p0 = -1;
      let p1 = -1;
      let p2 = -1;

      if (d0 > nd0) {
        nd0 = d0;
        p0 = 0;
      }
      if (d1 > nd0) {
        nd0 = d1;
        p0 = 1;
      }

      if (d2 > nd1) {
        nd1 = d2;
        p1 = 2;
      }

      if (can[i]) {
        if (d0 > nd2) {
          nd2 = d0 + a[i];
          p2 = 0;
        }
        if (d1 > NEG / 2 && i >= 2 && a[i - 1] > a[i - 2] + a[i]) {
          if (d1 + a[i] > nd2) {
            nd2 = d1 + a[i];
            p2 = 1;
          }
        }
      }

      par[i * 3] = p0;
      par[i * 3 + 1] = p1;
      par[i * 3 + 2] = p2;
      d0 = nd0;
      d1 = nd1;
      d2 = nd2;
    }

    let state = 0;
    let best = d0;
    if (d1 > best) {
      best = d1;
      state = 1;
    }
    if (d2 > best) {
      best = d2;
      state = 2;
    }

    const flip = new Uint8Array(n);
    for (let i = n - 1; i >= 0; i--) {
      if (state === 2) flip[i] = 1;
      if (i > 0) state = par[i * 3 + state];
    }

    const res = new Array(n);
    for (let i = 0; i < n; i++) {
      res[i] = flip[i] ? -a[i] : a[i];
    }
    print(res.join(' '));
  }
}

solve();
printAll();
