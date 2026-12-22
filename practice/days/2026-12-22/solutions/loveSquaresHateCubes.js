const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function cbrtFloorSq(s) {
  const sBig = BigInt(s);
  const sq = sBig * sBig;
  let c = BigInt(Math.floor(Math.pow(s, 2 / 3)));
  if (c < 0n) c = 0n;
  while ((c + 1n) * (c + 1n) * (c + 1n) <= sq) c++;
  while (c * c * c > sq) c--;
  return Number(c);
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const x = readInt();
    let s = x + Math.floor(Math.cbrt(x * x));
    for (let it = 0; it < 5; it++) {
      const ns = x + cbrtFloorSq(s);
      if (ns === s) break;
      s = ns;
    }
    while (s - cbrtFloorSq(s) < x) s++;
    while (s > 1 && s - 1 - cbrtFloorSq(s - 1) >= x) s--;
    const sb = BigInt(s);
    print((sb * sb).toString());
  }
}

solve();
printAll();
