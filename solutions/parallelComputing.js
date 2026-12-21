const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const n = Number(input[0]);

const steps = [];
let p = 1;
while (p < n) {
  const ops = [];
  for (let i = 2 * p; i <= n; i += 2 * p) {
    ops.push((i - p) + '+' + i + '=' + i);
  }
  if (ops.length > 0) steps.push(ops);
  p *= 2;
}
p = Math.floor(p / 2);
while (p >= 1) {
  const ops = [];
  for (let i = 3 * p; i <= n; i += 2 * p) {
    ops.push((i - p) + '+' + i + '=' + i);
  }
  if (ops.length > 0) steps.push(ops);
  p = Math.floor(p / 2);
}

const out = [String(steps.length)];
for (let i = 0; i < steps.length; i++) {
  out.push(steps[i].length + ' ' + steps[i].join(' '));
}
console.log(out.join('\n'));
