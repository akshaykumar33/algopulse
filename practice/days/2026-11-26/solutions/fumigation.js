const fs = require('fs');
const data = fs.readFileSync(0);
let pos = 0;
const readInt = () => {
  while (pos < data.length && data[pos] <= 32) pos++;
  let x = 0;
  while (pos < data.length && data[pos] > 32) x = x * 10 + (data[pos++] - 48);
  return x;
};
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt(), a = readInt(), b = readInt(), c = readInt();
    let best = a + b * n + c;
    const lim = Math.min(n, Math.ceil(Math.sqrt(n)) + 2);
    const upd = (z, x) => {
      if (z < 1 || x < 1) return;
      const rem = n - (z - 1) * x;
      const y = rem > x ? rem : x;
      const cost = a * x + b * y + c * z;
      if (cost < best) best = cost;
    };
    for (let z = 1; z <= lim; z++) {
      upd(z, 1);
      const x1 = Math.floor(n / z);
      upd(z, x1);
      upd(z, x1 + 1);
      upd(z, Math.ceil(n / z));
    }
    for (let x = 1; x <= lim; x++) {
      const z1 = Math.floor(n / x);
      upd(z1, x);
      upd(z1 + 1, x);
      upd(1 + Math.ceil((n - x) / x), x);
      upd(1, x);
    }
    print(best);
  }
}

solve();
printAll();
