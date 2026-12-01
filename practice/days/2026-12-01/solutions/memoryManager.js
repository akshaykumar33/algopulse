'use strict';

const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const t = parseInt(input[ptr++], 10);
  const m = parseInt(input[ptr++], 10);

  const mem = new Int32Array(m);
  let nextId = 1;
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const op = input[ptr++];
    if (op === 'alloc') {
      const sz = parseInt(input[ptr++], 10);
      let pos = -1;
      let run = 0;
      for (let i = 0; i < m; i++) {
        if (mem[i] === 0) {
          run++;
          if (run === sz) {
            pos = i - sz + 1;
            break;
          }
        } else {
          run = 0;
        }
      }
      if (pos === -1) {
        out.push('NULL');
      } else {
        const id = nextId++;
        for (let i = pos; i < pos + sz; i++) {
          mem[i] = id;
        }
        out.push(String(id));
      }
    } else if (op === 'erase') {
      const x = Number(input[ptr++]);
      if (x <= 0) {
        out.push('ILLEGAL_ERASE_ARGUMENT');
      } else {
        let found = false;
        for (let i = 0; i < m; i++) {
          if (mem[i] === x) {
            mem[i] = 0;
            found = true;
          }
        }
        if (!found) out.push('ILLEGAL_ERASE_ARGUMENT');
      }
    } else {
      let w = 0;
      for (let i = 0; i < m; i++) {
        if (mem[i] !== 0) {
          mem[w++] = mem[i];
        }
      }
      while (w < m) {
        mem[w++] = 0;
      }
    }
  }

  if (out.length > 0) {
    process.stdout.write(out.join('\n') + '\n');
  }
}

solve();
