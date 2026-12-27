const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readNum = () => Number(input[inputIndex++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const i = readNum();
  const k = readNum();
  const s = readNum();
  const ai = readNum();
  const bi = readNum();
  const d = k - i;
  const isOdd = Math.abs(d) % 2 === 1;
  let val;
  let exp;
  if (!isOdd) {
    val = ai + bi;
    exp = 2 * d - s;
  } else {
    val = 2 * Math.SQRT2 * (ai + Math.sqrt(3) * bi);
    exp = 2 * (d - 1) - s;
  }
  const ans = exp < -1074 ? 0 : val * Math.pow(2, exp);
  print(ans.toFixed(6));
}

solve();
printAll();
