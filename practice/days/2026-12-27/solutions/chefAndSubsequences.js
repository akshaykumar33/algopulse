const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readBig = () => BigInt(tokens[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function genProducts(arr, k) {
  let prods = [1n];
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    if (v > k) continue;
    const lim = k / v;
    const len = prods.length;
    for (let j = 0; j < len; j++) {
      if (prods[j] <= lim) {
        prods.push(prods[j] * v);
      }
    }
  }
  return prods;
}

function solve() {
  if (!tokens.length) return;
  const n = readInt();
  const k = readBig();
  const mid = n >> 1;
  const leftArr = [];
  const rightArr = [];
  for (let i = 0; i < n; i++) {
    const v = readBig();
    if (v <= k) {
      if (i < mid) leftArr.push(v);
      else rightArr.push(v);
    }
  }
  const left = genProducts(leftArr, k);
  const right = genProducts(rightArr, k);
  left.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  right.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  let j = right.length - 1;
  let ans = 0;
  for (let i = 0; i < left.length; i++) {
    const lv = left[i];
    while (j >= 0 && lv * right[j] > k) j--;
    if (j < 0) break;
    ans += j + 1;
  }
  print(ans - 1);
}

solve();
printAll();
