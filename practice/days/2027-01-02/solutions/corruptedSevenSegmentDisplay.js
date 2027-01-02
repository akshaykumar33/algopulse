const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MASKS = [
  0b1110111,
  0b0100100,
  0b1011101,
  0b1101101,
  0b0101110,
  0b1101011,
  0b1111011,
  0b0100101,
  0b1111111,
  0b1101111,
];

const POP = new Uint8Array(128);
for (let m = 1; m < 128; m++) {
  POP[m] = POP[m >> 1] + (m & 1);
}

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const xs = new Uint8Array(n);
    const ys = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = nextInt();
      ys[i] = nextInt();
    }
    let mn = 8;
    let mx = -1;
    for (let dead = 0; dead < 128; dead++) {
      const alive = 127 ^ dead;
      let ok = true;
      for (let i = 0; i < n; i++) {
        if (POP[MASKS[xs[i]] & alive] !== ys[i]) {
          ok = false;
          break;
        }
      }
      if (ok) {
        const d = POP[dead];
        if (d < mn) mn = d;
        if (d > mx) mx = d;
      }
    }
    if (mx === -1) {
      print('invalid');
    } else {
      print(mn + ' ' + mx);
    }
  }
}

solve();
printAll();
