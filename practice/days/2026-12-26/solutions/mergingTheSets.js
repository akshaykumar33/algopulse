const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const cnt = new Int32Array(m + 1);
    const sets = new Array(n);
    for (let i = 0; i < n; i++) {
      const len = nextInt();
      const s = new Int32Array(len);
      for (let j = 0; j < len; j++) {
        const x = nextInt();
        s[j] = x;
        cnt[x]++;
      }
      sets[i] = s;
    }
    let ok = true;
    for (let x = 1; x <= m; x++) {
      if (cnt[x] === 0) {
        ok = false;
        break;
      }
    }
    if (!ok) {
      print('NO');
      continue;
    }
    let redundant = 0;
    for (let i = 0; i < n; i++) {
      const s = sets[i];
      let canDrop = true;
      for (let j = 0; j < s.length; j++) {
        if (cnt[s[j]] < 2) {
          canDrop = false;
          break;
        }
      }
      if (canDrop) {
        redundant++;
        if (redundant >= 2) break;
      }
    }
    print(redundant >= 2 ? 'YES' : 'NO');
  }
}

solve();
printAll();
