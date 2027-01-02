const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const gcd = (a, b) => {
  while (b !== 0) {
    const tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
};

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [a, b, c, d] = readIntArray();
    const ab = a * b;
    let found = false;
    for (let x = a + 1; x <= c; x++) {
      const g = gcd(x, ab);
      const need = ab / g;
      const y = (Math.floor(b / need) + 1) * need;
      if (y <= d) {
        print(x + ' ' + y);
        found = true;
        break;
      }
    }
    if (!found) print('-1 -1');
  }
}

solve();
printAll();
