const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const a = +data[ptr++];
  const b = +data[ptr++];
  const c = +data[ptr++];
  const x = +data[ptr++];
  const y = +data[ptr++];
  const z = +data[ptr++];
  const extra =
    (a > x ? ((a - x) >> 1) : 0) +
    (b > y ? ((b - y) >> 1) : 0) +
    (c > z ? ((c - z) >> 1) : 0);
  const need =
    (x > a ? x - a : 0) +
    (y > b ? y - b : 0) +
    (z > c ? z - c : 0);
  console.log(extra >= need ? 'Yes' : 'No');
}

solve();
