const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);
const nextStr = () => input[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  const diff = new Uint8Array(1005);
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const a = nextStr();
    const b = nextStr();
    let ans = 0;
    for (let d = -(n - 1); d <= n - 1; d++) {
      const startA = d >= 0 ? d : 0;
      const startB = d >= 0 ? 0 : -d;
      const len = n - (d >= 0 ? d : -d);
      for (let i = 0; i < len; i++) {
        diff[i] = a.charCodeAt(startA + i) !== b.charCodeAt(startB + i) ? 1 : 0;
      }
      let l = 0;
      let bad = 0;
      for (let r = 0; r < len; r++) {
        bad += diff[r];
        while (bad > k) {
          bad -= diff[l++];
        }
        ans += r - l + 1;
      }
    }
    print(ans);
  }
}

solve();
printAll();
