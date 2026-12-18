const fs = require('fs');
const rb = Buffer.alloc(1 << 16);
let len = 0, ptr = 0;
const byte = () => {
  if (ptr === len) {
    len = 0;
    while (len === 0) {
      try {
        len = fs.readSync(0, rb, 0, rb.length, null);
      } catch (e) {
        if (e.code === 'EAGAIN') continue;
        if (e.code === 'EOF') process.exit(0);
        throw e;
      }
      if (len === 0) process.exit(0);
    }
    ptr = 0;
  }
  return rb[ptr++];
};
const nextInt = () => {
  let c = byte();
  while (c <= 32) c = byte();
  if (c === 45) process.exit(0);
  let x = 0;
  while (c > 32) {
    x = x * 10 + c - 48;
    c = byte();
  }
  return x;
};
const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  for (let i = 1; i <= 1000; i++) {
    fs.writeSync(1, i * i + '\n');
    if (nextInt() === 1) break;
  }
}
