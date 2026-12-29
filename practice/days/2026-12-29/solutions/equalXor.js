const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const cntL = new Uint8Array(n + 1);
    for (let i = 0; i < n; i++) {
      cntL[readInt()]++;
    }
    for (let i = 0; i < n; i++) {
      readInt();
    }
    const l = [];
    const r = [];
    const one = [];
    let pairs = 0;
    for (let v = 1; v <= n; v++) {
      if (cntL[v] === 2) {
        if (pairs < k) {
          l.push(v, v);
          pairs++;
        }
      } else if (cntL[v] === 1) {
        one.push(v);
      }
    }
    let pairsR = 0;
    for (let v = 1; v <= n; v++) {
      if (cntL[v] === 0 && pairsR < pairs) {
        r.push(v, v);
        pairsR++;
      }
    }
    const rem = 2 * k - l.length;
    for (let i = 0; i < rem; i++) {
      l.push(one[i]);
      r.push(one[i]);
    }
    print(l.join(' '));
    print(r.join(' '));
  }
}

solve();
printAll();
