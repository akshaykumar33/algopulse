const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function inter(a, b) {
  return [
    a[0] > b[0] ? a[0] : b[0],
    a[1] > b[1] ? a[1] : b[1],
    a[2] < b[2] ? a[2] : b[2],
    a[3] < b[3] ? a[3] : b[3]
  ];
}

function area(r) {
  if (r[0] >= r[2] || r[1] >= r[3]) return 0;
  return (r[2] - r[0]) * (r[3] - r[1]);
}

function solve() {
  if (ptr >= tokens.length) return;
  const w = [
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10)
  ];
  const b1 = [
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10)
  ];
  const b2 = [
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10),
    parseInt(tokens[ptr++], 10)
  ];
  const wb1 = inter(w, b1);
  const wb2 = inter(w, b2);
  const wb12 = inter(wb1, b2);
  const rem = area(w) - area(wb1) - area(wb2) + area(wb12);
  console.log(rem > 0 ? 'YES' : 'NO');
}

solve();
