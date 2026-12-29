const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const s = readStr();
    const n = s.length;
    let sumMod = 0;
    for (let i = 0; i < n; i++) {
      sumMod += s.charCodeAt(i) - 48;
    }
    sumMod %= 3;

    const lastEven = ((s.charCodeAt(n - 1) - 48) & 1) === 0;
    const prevEven = ((s.charCodeAt(n - 2) - 48) & 1) === 0;

    let best = -1;
    let lastValid = -1;

    if (lastEven) {
      for (let i = 0; i < n - 1; i++) {
        const d = s.charCodeAt(i) - 48;
        if (d % 3 === sumMod) {
          lastValid = i;
          const next = s.charCodeAt(i + 1) - 48;
          if (d < next) {
            best = i;
            break;
          }
        }
      }
    }

    if (best === -1) {
      if (prevEven && (s.charCodeAt(n - 1) - 48) % 3 === sumMod) {
        best = n - 1;
      } else {
        best = lastValid;
      }
    }

    if (best === -1) {
      print('-1');
    } else {
      print(s.slice(0, best) + s.slice(best + 1));
    }
  }
}

solve();
printAll();
