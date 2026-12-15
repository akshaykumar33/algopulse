const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function prec(op) {
  if (op === '+' || op === '-') return 1;
  if (op === '*' || op === '/') return 2;
  if (op === '^') return 3;
  return 0;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const s = input[ptr++];
    const ops = [];
    const res = [];
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch >= 'a' && ch <= 'z') {
        res.push(ch);
      } else if (ch === '(') {
        ops.push(ch);
      } else if (ch === ')') {
        while (ops.length > 0 && ops[ops.length - 1] !== '(') {
          res.push(ops.pop());
        }
        ops.pop();
      } else {
        const p = prec(ch);
        while (
          ops.length > 0 &&
          ops[ops.length - 1] !== '(' &&
          (prec(ops[ops.length - 1]) > p || (prec(ops[ops.length - 1]) === p && ch !== '^'))
        ) {
          res.push(ops.pop());
        }
        ops.push(ch);
      }
    }
    while (ops.length > 0) {
      res.push(ops.pop());
    }
    out.push(res.join(''));
  }
  console.log(out.join('\n'));
}

solve();

function main() {}
