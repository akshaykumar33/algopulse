const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function calc(p, q, a, b) {
  const l1 = p;
  const l2 = q;
  const l3 = a - p;
  const l4 = b - q;
  return (
    Math.abs(l1 - l2) +
    Math.abs(l2 - l3) +
    Math.abs(l3 - l4) +
    Math.abs(l4 - l1)
  );
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s1 = readLine().trim();
    const s2 = readLine().trim();
    const n1 = s1.length;
    const n2 = s2.length;
    const a = n1 - 1;
    const b = n2 - 1;
    const best1 = new Int32Array(26).fill(-1);
    const diff1 = new Int32Array(26).fill(1e9);
    for (let i = 0; i < n1; i++) {
      const c = s1.charCodeAt(i) - 65;
      const d = Math.abs(2 * i - a);
      if (d < diff1[c]) {
        diff1[c] = d;
        best1[c] = i;
      }
    }
    const best2 = new Int32Array(26).fill(-1);
    const diff2 = new Int32Array(26).fill(1e9);
    for (let j = 0; j < n2; j++) {
      const c = s2.charCodeAt(j) - 65;
      const d = Math.abs(2 * j - b);
      if (d < diff2[c]) {
        diff2[c] = d;
        best2[c] = j;
      }
    }
    let ans = 1e9;
    for (let c = 0; c < 26; c++) {
      if (best1[c] !== -1 && best2[c] !== -1) {
        const val = calc(best1[c], best2[c], a, b);
        if (val < ans) ans = val;
      }
    }
    print(ans);
  }
}

solve();
printAll();
