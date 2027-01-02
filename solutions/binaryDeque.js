const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const s = nextInt();
    const a = new Uint8Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      total += v;
    }
    if (total < s) {
      print(-1);
      continue;
    }
    let l = 0;
    let cur = 0;
    let best = 0;
    for (let r = 0; r < n; r++) {
      cur += a[r];
      while (cur > s) cur -= a[l++];
      if (cur === s) {
        const len = r - l + 1;
        if (len > best) best = len;
      }
    }
    print(n - best);
  }
}

solve();
printAll();
