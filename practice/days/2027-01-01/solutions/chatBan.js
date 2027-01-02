const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);
const nextBigInt = () => BigInt(data[idx++]);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const k = nextBigInt();
    const x = nextBigInt();
    const totalMsgs = 2n * k - 1n;
    const totalEmotes = k * k;
    if (x >= totalEmotes) {
      output.push(totalMsgs.toString());
      continue;
    }
    let lo = 1n;
    let hi = totalMsgs;
    while (lo < hi) {
      const mid = (lo + hi) / 2n;
      let emotes;
      if (mid <= k) {
        emotes = (mid * (mid + 1n)) / 2n;
      } else {
        const rem = totalMsgs - mid;
        emotes = totalEmotes - (rem * (rem + 1n)) / 2n;
      }
      if (emotes >= x) hi = mid;
      else lo = mid + 1n;
    }
    output.push(lo.toString());
  }
}

solve();
console.log(output.join('\n'));
