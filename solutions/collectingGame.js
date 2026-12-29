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
    const vals = new Float64Array(n);
    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      vals[i] = readInt();
      order[i] = i;
    }
    order.sort((a, b) => vals[a] - vals[b]);
    const pref = new Float64Array(n);
    pref[0] = vals[order[0]];
    for (let i = 1; i < n; i++) {
      pref[i] = pref[i - 1] + vals[order[i]];
    }
    const reach = new Int32Array(n);
    reach[n - 1] = n - 1;
    for (let i = n - 2; i >= 0; i--) {
      if (pref[i] >= vals[order[i + 1]]) {
        reach[i] = reach[i + 1];
      } else {
        reach[i] = i;
      }
    }
    const ans = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      ans[order[i]] = reach[i];
    }
    print(ans.join(' '));
  }
}

solve();
printAll();
