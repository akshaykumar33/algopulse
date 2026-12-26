const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n + 1);
    const b = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = readInt();
    for (let i = 1; i <= n; i++) b[i] = readInt();

    const nxt = new Int32Array(n + 2);
    nxt.fill(n + 1);
    const dp = new Int32Array(n + 2);

    let total = 0;
    for (let i = n; i >= 1; i--) {
      const ai = a[i];
      const bi = b[i];
      if (ai === bi) {
        const j = nxt[ai + 1];
        if (j === n + 1) {
          dp[i] = n + 1;
        } else if (a[j] === ai + 1 && b[j] === ai + 1) {
          dp[i] = dp[j];
        } else {
          dp[i] = j;
        }
      }
      nxt[ai] = i;
      nxt[bi] = i;

      const j1 = nxt[1];
      let fail;
      if (j1 === n + 1) {
        fail = n + 1;
      } else if (a[j1] === 1 && b[j1] === 1) {
        fail = dp[j1];
      } else {
        fail = j1;
      }
      total += fail - i;
    }

    print(total);
  }
}

solve();
printAll();
