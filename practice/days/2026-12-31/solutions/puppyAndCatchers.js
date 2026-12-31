const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let neg = false;
  if (buf[pos] === 45) {
    neg = true;
    pos++;
  }
  let val = 0;
  while (pos < len && buf[pos] > 32) {
    val = val * 10 + (buf[pos++] - 48);
  }
  return neg ? -val : val;
}

const n = nextInt();
const m = nextInt();
const freqX = new Int32Array(2 * m + 1);
const freqY = new Int32Array(2 * m + 1);

let leX = 0;
let gtX = 0;
let leY = 0;
let gtY = 0;
let sumDist = 0;

for (let i = 0; i < n; i++) {
  const x = nextInt();
  const y = nextInt();
  sumDist += (x < 0 ? -x : x) + (y < 0 ? -y : y);
  if (x <= 0) leX++;
  else gtX++;
  if (x >= -m && x <= m) freqX[x + m]++;
  if (y <= 0) leY++;
  else gtY++;
  if (y >= -m && y <= m) freqY[y + m]++;
}

while (pos < len && buf[pos] <= 32) pos++;

let cx = 0;
let cy = 0;
const out = new Array(m);
for (let i = 0; i < m; i++) {
  const ch = buf[pos++];
  if (ch === 82) {
    sumDist += leX - gtX;
    cx++;
    const f = freqX[cx + m];
    leX += f;
    gtX -= f;
  } else if (ch === 76) {
    const f = freqX[cx + m];
    leX -= f;
    gtX += f;
    cx--;
    sumDist += gtX - leX;
  } else if (ch === 85) {
    sumDist += leY - gtY;
    cy++;
    const f = freqY[cy + m];
    leY += f;
    gtY -= f;
  } else {
    const f = freqY[cy + m];
    leY -= f;
    gtY += f;
    cy--;
    sumDist += gtY - leY;
  }
  out[i] = sumDist;
}

console.log(out.join('\n'));
