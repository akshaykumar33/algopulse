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

function nextTokenCode() {
  while (pos < len && buf[pos] <= 32) pos++;
  const c0 = buf[pos];
  const c3 = buf[pos + 3];
  while (pos < len && buf[pos] > 32) pos++;
  return (c0 === 82 ? 0 : 2) + (c3 === 83 ? 0 : 1);
}

function bitAdd(bit, maxN, i, delta) {
  for (; i <= maxN; i += i & -i) bit[i] += delta;
}

function bitSum(bit, i) {
  let s = 0;
  for (; i > 0; i -= i & -i) s += bit[i];
  return s;
}

function solve() {
  const n = nextInt();
  const q = nextInt();
  const maxT = q + 2;

  const rowTime = new Int32Array(n + 1);
  const rowVal = new Uint8Array(n + 1);
  const colTime = new Int32Array(n + 1);
  const colVal = new Uint8Array(n + 1);

  const rowBit0 = new Int32Array(maxT + 1);
  const rowBit1 = new Int32Array(maxT + 1);
  const colBit0 = new Int32Array(maxT + 1);
  const colBit1 = new Int32Array(maxT + 1);

  let rowCnt0 = 0;
  let rowCnt1 = 0;
  let colCnt0 = 0;
  let colCnt1 = 0;
  let timer = 0;

  const out = [];
  for (let qi = 0; qi < q; qi++) {
    const op = nextTokenCode();
    const idx = nextInt();
    if (op === 0) {
      const x = nextInt();
      const ot = rowTime[idx];
      if (ot > 0) {
        if (rowVal[idx] === 0) {
          bitAdd(rowBit0, maxT, ot, -1);
          rowCnt0--;
        } else {
          bitAdd(rowBit1, maxT, ot, -1);
          rowCnt1--;
        }
      }
      timer++;
      rowTime[idx] = timer;
      rowVal[idx] = x;
      if (x === 0) {
        bitAdd(rowBit0, maxT, timer, 1);
        rowCnt0++;
      } else {
        bitAdd(rowBit1, maxT, timer, 1);
        rowCnt1++;
      }
    } else if (op === 2) {
      const x = nextInt();
      const ot = colTime[idx];
      if (ot > 0) {
        if (colVal[idx] === 0) {
          bitAdd(colBit0, maxT, ot, -1);
          colCnt0--;
        } else {
          bitAdd(colBit1, maxT, ot, -1);
          colCnt1--;
        }
      }
      timer++;
      colTime[idx] = timer;
      colVal[idx] = x;
      if (x === 0) {
        bitAdd(colBit0, maxT, timer, 1);
        colCnt0++;
      } else {
        bitAdd(colBit1, maxT, timer, 1);
        colCnt1++;
      }
    } else if (op === 1) {
      const t0 = rowTime[idx];
      if (rowVal[idx] === 0) {
        const after1 = colCnt1 - bitSum(colBit1, t0);
        out.push(n - after1);
      } else {
        const after0 = colCnt0 - bitSum(colBit0, t0);
        out.push(after0);
      }
    } else {
      const t0 = colTime[idx];
      if (colVal[idx] === 0) {
        const after1 = rowCnt1 - bitSum(rowBit1, t0);
        out.push(n - after1);
      } else {
        const after0 = rowCnt0 - bitSum(rowBit0, t0);
        out.push(after0);
      }
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
