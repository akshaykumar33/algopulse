const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!input || input.length === 0 || input[0] === '') return;
  let ptr = 0;
  const t = parseInt(input[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    ptr++;
    const r1 = parseInt(input[ptr++], 10);
    const g1 = parseInt(input[ptr++], 10);
    const b1 = parseInt(input[ptr++], 10);
    const r2 = parseInt(input[ptr++], 10);
    const g2 = parseInt(input[ptr++], 10);
    const b2 = parseInt(input[ptr++], 10);
    const r3 = parseInt(input[ptr++], 10);
    const g3 = parseInt(input[ptr++], 10);
    const b3 = parseInt(input[ptr++], 10);

    const upper = g1 + b1 + b2;
    const lower = r2 + r3 + g3;
    out.push(String(upper > lower ? upper : lower));
  }

  console.log(out.join('\n'));
}

solve();
