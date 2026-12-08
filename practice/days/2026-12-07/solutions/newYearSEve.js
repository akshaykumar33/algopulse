const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const n = BigInt(data[0]);
const k = BigInt(data[1]);
if (k === 1n) {
  console.log(n.toString());
} else {
  const bits = BigInt(n.toString(2).length);
  console.log(((1n << bits) - 1n).toString());
}
