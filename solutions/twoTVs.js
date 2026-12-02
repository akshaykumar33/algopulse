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
  const l = new Int32Array(n);
  const r = new Int32Array(n);
  const order = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    l[i] = readInt();
    r[i] = readInt();
    order[i] = i;
  }
  order.sort((a, b) => l[a] - l[b] || r[a] - r[b]);
  let end1 = -1;
  let end2 = -1;
  let ok = true;
  for (let k = 0; k < n; k++) {
    const i = order[k];
    if (l[i] > end1) {
      end1 = r[i];
    } else if (l[i] > end2) {
      end2 = r[i];
    } else {
      ok = false;
      break;
    }
  }
  print(ok ? 'YES' : 'NO');
}

solve();
printAll();
