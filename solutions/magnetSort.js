const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readToken = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
};

const readInt = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
};

const readIntArray = (n) => {
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = readInt();
  return arr;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray(n);
    const s = readToken();
    const b = new Int32Array(a);
    b.sort();
    let first = -1;
    let last = -1;
    for (let i = 0; i < n; i++) {
      if (a[i] !== b[i]) {
        if (first === -1) first = i;
        last = i;
      }
    }
    if (first === -1) {
      print(0);
      continue;
    }
    let hasN = false;
    let hasS = false;
    for (let i = 0; i < n; i++) {
      if (s[i] === 'N') hasN = true;
      else hasS = true;
    }
    if (!hasN || !hasS) {
      print(-1);
      continue;
    }
    let prefN = false;
    let prefS = false;
    for (let i = 0; i <= first; i++) {
      if (s[i] === 'N') prefN = true;
      else prefS = true;
    }
    let sufN = false;
    let sufS = false;
    for (let i = last; i < n; i++) {
      if (s[i] === 'N') sufN = true;
      else sufS = true;
    }
    if ((prefN && sufS) || (prefS && sufN)) {
      print(1);
    } else {
      print(2);
    }
  }
}

solve();
printAll();
