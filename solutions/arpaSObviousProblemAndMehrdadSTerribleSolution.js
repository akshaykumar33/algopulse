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
  const x = readInt();
  const cnt = new Int32Array(131072);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const v = readInt();
    const need = v ^ x;
    if (need < 131072) ans += cnt[need];
    cnt[v]++;
  }
  print(ans);
}

solve();
printAll();
