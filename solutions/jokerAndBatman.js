const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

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

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const l = readInt();
    const grp = new Int32Array(n + 1);
    for (let i = 1; i <= m; i++) {
      const k = readInt();
      for (let j = 0; j < k; j++) {
        grp[readInt()] = i;
      }
    }
    let ans = 1;
    let prev = grp[readInt()];
    for (let i = 1; i < l; i++) {
      const cur = grp[readInt()];
      if (cur !== prev) {
        ans++;
        prev = cur;
      }
    }
    print(ans);
  }
}

solve();
printAll();
