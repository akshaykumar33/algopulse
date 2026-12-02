const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function isVowel(ch) {
  return ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u';
}

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const s = tokens[ptr++];
  const res = [];
  let run = 0;
  let first = '';
  let same = true;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (isVowel(ch)) {
      run = 0;
      first = '';
      same = true;
      res.push(ch);
    } else {
      if (run === 0) {
        run = 1;
        first = ch;
        same = true;
      } else {
        run++;
        if (ch !== first) same = false;
      }
      if (run >= 3 && !same) {
        res.push(' ');
        run = 1;
        first = ch;
        same = true;
      }
      res.push(ch);
    }
  }
  print(res.join(''));
}

solve();
printAll();
