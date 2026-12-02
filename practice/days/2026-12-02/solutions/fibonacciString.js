const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readToken = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
};

const readInt = () => parseInt(readToken(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function isFibSeq(arr) {
  for (let i = 2; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1] + arr[i - 2]) return false;
  }
  return true;
}

function solve() {
  const T = readInt();
  const cnt = new Int32Array(26);
  for (let t = 0; t < T; t++) {
    const s = readToken();
    cnt.fill(0);
    for (let i = 0; i < s.length; i++) {
      cnt[s.charCodeAt(i) - 97]++;
    }
    const vals = [];
    for (let i = 0; i < 26; i++) {
      if (cnt[i] > 0) vals.push(cnt[i]);
    }
    if (vals.length < 3) {
      print('Dynamic');
      continue;
    }
    vals.sort((a, b) => a - b);
    let ok = isFibSeq(vals);
    if (!ok) {
      const tmp = vals[0];
      vals[0] = vals[1];
      vals[1] = tmp;
      ok = isFibSeq(vals);
    }
    print(ok ? 'Dynamic' : 'Not');
  }
}

solve();
printAll();
