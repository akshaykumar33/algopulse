const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const B = parseInt(input[ptr++], 10);
    const G = parseInt(input[ptr++], 10);
    const X = parseInt(input[ptr++], 10);
    const Y = parseInt(input[ptr++], 10);
    const N = parseInt(input[ptr++], 10);
    if (X + Y > N) {
      out.push('-1');
      continue;
    }
    const k = Math.floor((B + G + N - 1) / N);
    if (k <= Math.floor(B / X) && k <= Math.floor(G / Y)) {
      out.push(String(k));
    } else {
      out.push('-1');
    }
  }
  console.log(out.join('\n'));
}

solve();
