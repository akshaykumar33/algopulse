const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const prev = new Int32Array(26);
  const next = new Int32Array(26);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readLine().trim();
    prev.fill(-1);
    next.fill(-1);
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      const v = s.charCodeAt(i) - 97;
      if (prev[v] === -1) {
        let len = 0;
        let tail = v;
        while (next[tail] !== -1) {
          tail = next[tail];
          len++;
        }
        let head = v;
        while (prev[head] !== -1) {
          head = prev[head];
          len++;
        }
        for (let u = 0; u < 26; u++) {
          if (next[u] !== -1 || u === v) continue;
          if (u === tail && len < 25) continue;
          prev[v] = u;
          next[u] = v;
          break;
        }
      }
      out[i] = String.fromCharCode(97 + prev[v]);
    }
    print(out.join(''));
  }
}

solve();
printAll();
