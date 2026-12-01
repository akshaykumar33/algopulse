'use strict';

const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const s = Number(input[ptr++]);
  const k = Number(input[ptr++]);

  const fib = [1];
  let sum = 1;
  while (true) {
    const next = sum;
    if (next > s) break;
    fib.push(next);
    sum += next;
    if (fib.length > k) {
      sum -= fib[fib.length - 1 - k];
    }
  }

  const ans = [];
  let rem = s;
  for (let i = fib.length - 1; i >= 0 && rem > 0; i--) {
    if (fib[i] <= rem) {
      ans.push(fib[i]);
      rem -= fib[i];
    }
  }

  if (ans.length === 1) {
    ans.push(0);
  }

  process.stdout.write(ans.length + '\n' + ans.join(' ') + '\n');
}

solve();
