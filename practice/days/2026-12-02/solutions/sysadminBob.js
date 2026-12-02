const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readToken = () => tokens[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const s = readToken();
  const n = s.length;
  const pos = [];
  for (let i = 0; i < n; i++) {
    if (s[i] === '@') pos.push(i);
  }
  if (pos.length === 0 || pos[0] === 0 || pos[pos.length - 1] === n - 1) {
    print('No solution');
    return;
  }
  for (let i = 0; i + 1 < pos.length; i++) {
    if (pos[i + 1] - pos[i] < 3) {
      print('No solution');
      return;
    }
  }
  const res = [];
  let start = 0;
  for (let i = 0; i + 1 < pos.length; i++) {
    const end = pos[i] + 2;
    res.push(s.slice(start, end));
    start = end;
  }
  res.push(s.slice(start));
  print(res.join(','));
}

solve();
printAll();
