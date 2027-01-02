const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextStr = () => data[pos++];
const nextInt = () => Number(data[pos++]);
const nextBig = () => BigInt(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const c = nextInt();
    const q = nextInt();
    const s = nextStr();
    const left = new Array(c);
    const start = new Array(c);
    const end = new Array(c);
    let curLen = BigInt(n);
    for (let i = 0; i < c; i++) {
      const l = nextBig();
      const r = nextBig();
      left[i] = l;
      start[i] = curLen + 1n;
      curLen += r - l + 1n;
      end[i] = curLen;
    }
    for (let i = 0; i < q; i++) {
      let k = nextBig();
      for (let j = c - 1; j >= 0; j--) {
        if (k >= start[j] && k <= end[j]) {
          k = left[j] + (k - start[j]);
        }
      }
      print(s[Number(k) - 1]);
    }
  }
}

solve();
printAll();
