const fs = require('fs');

const rb = Buffer.alloc(64);
let len = 0;
let ptr = 0;

function byte() {
  if (ptr === len) {
    len = 0;
    while (len === 0) {
      try {
        len = fs.readSync(0, rb, 0, rb.length, null);
      } catch (e) {
        if (e.code === 'EAGAIN') continue;
        return -1;
      }
      if (len === 0) return -1;
    }
    ptr = 0;
  }
  return rb[ptr++];
}

function nextInt() {
  let c = byte();
  while (c !== -1 && c <= 32) c = byte();
  if (c === -1) return 0;
  let neg = false;
  if (c === 45) {
    neg = true;
    c = byte();
  }
  let x = 0;
  while (c > 32) {
    x = x * 10 + c - 48;
    c = byte();
  }
  return neg ? -x : x;
}

function solve() {
  fs.writeSync(1, '1\n3 1 1 2\n3 3 4 4\n');
  const diff = nextInt();
  let ans = 5;
  if (diff === 2) ans = 1;
  else if (diff === 1) ans = 2;
  else if (diff === -1) ans = 3;
  else if (diff === -2) ans = 4;
  fs.writeSync(1, `2\n${ans}\n`);
}

solve();
