const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const q = readInt();
    const dq = new Int32Array(q * 2 + 5);
    let head = q + 2;
    let tail = q + 2;
    let rev = 0;
    let len = 0;
    let sum = 0n;
    let riz = 0n;
    let rriz = 0n;
    for (let i = 0; i < q; i++) {
      const op = readInt();
      if (op === 3) {
        const k = readInt();
        const kb = BigInt(k);
        len++;
        const ln = BigInt(len);
        sum += kb;
        riz += kb * ln;
        rriz += sum;
        if (rev === 0) dq[tail++] = k;
        else dq[--head] = k;
      } else if (op === 2) {
        rev ^= 1;
        const tmp = riz;
        riz = rriz;
        rriz = tmp;
      } else {
        let x;
        if (rev === 0) {
          x = dq[--tail];
          dq[--head] = x;
        } else {
          x = dq[head++];
          dq[tail++] = x;
        }
        const xb = BigInt(x);
        const ln = BigInt(len);
        riz = riz + sum - xb * ln;
        rriz = rriz - sum + xb * ln;
      }
      print(riz.toString());
    }
  }
}

solve();
printAll();
