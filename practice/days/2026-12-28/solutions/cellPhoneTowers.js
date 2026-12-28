const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const TABLE = 4096;
  const MASK = TABLE - 1;
  const stamp = new Int32Array(TABLE);
  const hkey = new Int32Array(TABLE);
  const hdist = new Int32Array(TABLE);
  const htype = new Uint8Array(TABLE);
  const used = new Int32Array(TABLE);
  let curStamp = 0;

  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const total = n + m;
    const px = new Int32Array(total);
    const py = new Int32Array(total);
    for (let i = 0; i < total; i++) {
      px[i] = readInt();
      py[i] = readInt();
    }

    let visible = 0;
    for (let i = 0; i < n; i++) {
      curStamp++;
      let usedCnt = 0;
      const ix = px[i];
      const iy = py[i];

      for (let j = 0; j < total; j++) {
        if (j === i) continue;
        const dx = px[j] - ix;
        const dy = py[j] - iy;
        const ax = dx < 0 ? -dx : dx;
        const ay = dy < 0 ? -dy : dy;
        const g = gcd(ax, ay);
        const ux = (dx / g) | 0;
        const uy = (dy / g) | 0;
        const key = (ux + 20000) * 40001 + (uy + 20000);
        const d2 = dx * dx + dy * dy;
        const isTower = j < n ? 1 : 0;

        let slot = (Math.imul(key, 2654435761) >>> 20) & MASK;
        while (stamp[slot] === curStamp && hkey[slot] !== key) {
          slot = (slot + 1) & MASK;
        }
        if (stamp[slot] !== curStamp) {
          stamp[slot] = curStamp;
          hkey[slot] = key;
          hdist[slot] = d2;
          htype[slot] = isTower;
          used[usedCnt++] = slot;
        } else if (d2 < hdist[slot]) {
          hdist[slot] = d2;
          htype[slot] = isTower;
        }
      }

      for (let k = 0; k < usedCnt; k++) {
        visible += htype[used[k]];
      }
    }

    print(visible >> 1);
  }
}

solve();
printAll();
