const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readString = () => input[inputIndex++];
const readInt = () => parseInt(readString(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const TOTAL_PROD = 41;
const TOTAL_LOC = 1211;
const BUCKETS = TOTAL_PROD * TOTAL_LOC * 2;
const store = new Array(BUCKETS);

function bitAdd(arr, i, v) {
  for (; i <= 90; i += i & -i) {
    arr[i] += v;
  }
}

function bitSum(arr, i) {
  let s = 0;
  for (; i > 0; i -= i & -i) {
    s += arr[i];
  }
  return s;
}

function getProdKeys(str) {
  if (str === '-1') return [0];
  const dot = str.indexOf('.');
  if (dot === -1) {
    const p = parseInt(str, 10);
    return [0, 1 + p];
  }
  const p = parseInt(str.slice(0, dot), 10);
  const s = parseInt(str.slice(dot + 1), 10);
  return [0, 1 + p, 11 + p * 3 + s];
}

function getProdQueryKey(str) {
  if (str === '-1') return 0;
  const dot = str.indexOf('.');
  if (dot === -1) {
    return 1 + parseInt(str, 10);
  }
  const p = parseInt(str.slice(0, dot), 10);
  const s = parseInt(str.slice(dot + 1), 10);
  return 11 + p * 3 + s;
}

function getLocKeys(str) {
  if (str === '-1') return [0];
  const parts = str.split('.');
  const pr = parseInt(parts[0], 10);
  if (parts.length === 1) {
    return [0, 1 + pr];
  }
  const ci = parseInt(parts[1], 10);
  if (parts.length === 2) {
    return [0, 1 + pr, 11 + pr * 20 + ci];
  }
  const re = parseInt(parts[2], 10);
  return [0, 1 + pr, 11 + pr * 20 + ci, 211 + pr * 100 + ci * 5 + re];
}

function getLocQueryKey(str) {
  if (str === '-1') return 0;
  const parts = str.split('.');
  const pr = parseInt(parts[0], 10);
  if (parts.length === 1) {
    return 1 + pr;
  }
  const ci = parseInt(parts[1], 10);
  if (parts.length === 2) {
    return 11 + pr * 20 + ci;
  }
  const re = parseInt(parts[2], 10);
  return 211 + pr * 100 + ci * 5 + re;
}

function solve() {
  const S = readInt();
  for (let i = 0; i < S; i++) {
    const type = readString();
    const pStr = readString();
    const lStr = readString();
    const sex = readString() === 'M' ? 0 : 1;
    const ageStr = readString();
    if (type === 'I') {
      const age = parseInt(ageStr, 10);
      const units = readInt();
      const pKeys = getProdKeys(pStr);
      const lKeys = getLocKeys(lStr);
      for (let pi = 0; pi < pKeys.length; pi++) {
        const pBase = pKeys[pi] * TOTAL_LOC;
        for (let li = 0; li < lKeys.length; li++) {
          const id = (pBase + lKeys[li]) * 2 + sex;
          let arr = store[id];
          if (!arr) {
            arr = new Int32Array(91);
            store[id] = arr;
          }
          bitAdd(arr, age, units);
        }
      }
    } else {
      const pk = getProdQueryKey(pStr);
      const lk = getLocQueryKey(lStr);
      const id = (pk * TOTAL_LOC + lk) * 2 + sex;
      const arr = store[id];
      if (!arr) {
        print(0);
        continue;
      }
      const dash = ageStr.indexOf('-');
      if (dash === -1) {
        const a = parseInt(ageStr, 10);
        print(bitSum(arr, a) - bitSum(arr, a - 1));
      } else {
        const l = parseInt(ageStr.slice(0, dash), 10);
        const r = parseInt(ageStr.slice(dash + 1), 10);
        print(bitSum(arr, r) - bitSum(arr, l - 1));
      }
    }
  }
}

solve();
printAll();
