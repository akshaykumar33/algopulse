const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const k = +data[ptr++];
const a = new Int32Array(n);
for (let i = 0; i < n; i++) a[i] = +data[ptr++];
let bestCost = n + 1;
let bestStart = 1;
for (let i = 0; i < n; i++) {
  const s = a[i] - i * k;
  if (s < 1) continue;
  let cost = 0;
  for (let j = 0; j < n; j++) {
    if (a[j] !== s + j * k) cost++;
  }
  if (cost < bestCost) {
    bestCost = cost;
    bestStart = s;
  }
}
const out = [String(bestCost)];
for (let j = 0; j < n; j++) {
  const want = bestStart + j * k;
  if (a[j] < want) out.push('+ ' + (j + 1) + ' ' + (want - a[j]));
  else if (a[j] > want) out.push('- ' + (j + 1) + ' ' + (a[j] - want));
}
console.log(out.join('\n'));
