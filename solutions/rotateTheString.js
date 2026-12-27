const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readString = () => input[inputIndex++];
const readInt = () => parseInt(readString(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readString();
    const m = readInt();
    const p = readInt();
    const n = s.length;
    const pi = new Int32Array(n);
    for (let i = 1; i < n; i++) {
      let j = pi[i - 1];
      while (j > 0 && s.charCodeAt(i) !== s.charCodeAt(j)) {
        j = pi[j - 1];
      }
      if (s.charCodeAt(i) === s.charCodeAt(j)) j++;
      pi[i] = j;
    }
    const cand = n - pi[n - 1];
    const d = n % cand === 0 ? cand : n;
    let cur = 0;
    let ans = -1;
    for (let step = 1; step <= 2 * d; step++) {
      cur = (cur + ((step & 1) === 1 ? m : p)) % d;
      if (cur === 0) {
        ans = step;
        break;
      }
    }
    print(ans);
  }
}

solve();
printAll();
