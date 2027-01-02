const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readStringArray = () => readLine().trim().split(/\s+/);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const c = readStringArray();
  print(c[0] + ' ' + c[1]);
  print(c[1] + ' ' + c[2]);
  print(c[2] + ' ' + c[0]);
}

solve();
printAll();
