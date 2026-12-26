const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const mx = n + m;
    const inA = new Uint8Array(mx + 1);
    const distinct = [];
    for (let i = 0; i < n; i++) {
      const x = readInt();
      if (!inA[x]) {
        inA[x] = 1;
        distinct.push(x);
      }
    }

    let L = 1;
    let over = false;
    for (let i = 0; i < distinct.length; i++) {
      const x = distinct[i];
      if (!over) {
        const g = gcd(L, x);
        const nxt = (L / g) * x;
        if (nxt > mx) over = true;
        else L = nxt;
      }
    }

    const hasDiv = new Uint8Array(mx + 1);
    for (let i = 0; i < distinct.length; i++) {
      const x = distinct[i];
      for (let k = x; k <= mx; k += x) hasDiv[k] = 1;
    }

    let cntA = 0;
    let cntB = 0;
    let cntC = 0;
    for (let i = 0; i < m; i++) {
      const y = readInt();
      if (!over && y % L === 0) cntA++;
      else if (!hasDiv[y]) cntB++;
      else cntC++;
    }

    print(cntA + (cntC & 1) > cntB ? 'Alice' : 'Bob');
  }
}

solve();
printAll();
