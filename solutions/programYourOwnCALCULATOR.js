const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const a = +data[0];
const b = +data[1];
const op = data[2];
if (op === '+') console.log(a + b);
else if (op === '-') console.log(a - b);
else if (op === '*') console.log(a * b);
else console.log((a / b).toFixed(8));
