const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const n = readInt();
  const a = readInt();
  const b = readInt();
  const k = readInt();
  const ab = a + b;
  const costs = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const h = readInt();
    let r = h % ab;
    if (r === 0) r = ab;
    costs[i] = r <= a ? 0 : Math.floor((r - 1) / a);
  }
  costs.sort();
  let ans = 0;
  let used = 0;
  for (let i = 0; i < n; i++) {
    if (used + costs[i] <= k) {
      used += costs[i];
      ans++;
    } else {
      break;
    }
  }
  print(ans);
}

solve();
printAll();
