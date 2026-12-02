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
  const h = readInt();
  const a = new Int32Array(h + 1);
  let total = 0;
  for (let i = 0; i <= h; i++) {
    a[i] = readInt();
    total += a[i];
  }
  let bad = -1;
  for (let i = 1; i <= h; i++) {
    if (a[i - 1] > 1 && a[i] > 1) {
      bad = i;
      break;
    }
  }
  if (bad === -1) {
    print('perfect');
    return;
  }
  print('ambiguous');
  const p1 = new Int32Array(total);
  const p2 = new Int32Array(total);
  p1[0] = 0;
  p2[0] = 0;
  let prevFirst = 1;
  let curId = 2;
  for (let lvl = 1; lvl <= h; lvl++) {
    const cnt = a[lvl];
    const nextFirst = curId;
    for (let j = 0; j < cnt; j++) {
      p1[curId - 1] = prevFirst;
      p2[curId - 1] = lvl === bad && j === cnt - 1 ? prevFirst + 1 : prevFirst;
      curId++;
    }
    prevFirst = nextFirst;
  }
  print(p1.join(' '));
  print(p2.join(' '));
}

solve();
printAll();
