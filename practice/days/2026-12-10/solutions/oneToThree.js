const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = nextInt();

    for (let i = 1; i + 1 < n; i++) {
      if (arr[i - 1] === 2 && arr[i + 1] === 2 && arr[i] === 3) {
        arr[i] = 1;
      }
    }

    let ans = 0;
    let i = 0;
    while (i < n) {
      if (arr[i] === 2) {
        ans += 2;
        i++;
        continue;
      }
      let j = i;
      while (j < n && arr[j] !== 2) j++;
      const m = j - i;
      let trans = 0;
      for (let p = i; p + 1 < j; p++) {
        if (arr[p] !== arr[p + 1]) trans++;
      }
      let k3;
      if (trans === 0) {
        k3 = arr[i] === 3 ? m : 0;
      } else if (arr[i] === 1 && arr[j - 1] === 1) {
        k3 = trans >> 1;
      } else if (arr[i] === 3 && arr[j - 1] === 3) {
        k3 = (trans >> 1) + 1;
      } else {
        k3 = (trans + 1) >> 1;
      }
      ans += m + 2 * k3;
      i = j;
    }

    print(ans);
  }
}

solve();
printAll();
