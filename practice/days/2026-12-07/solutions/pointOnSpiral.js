const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const tx = +data[0];
const ty = +data[1];
let x = 0, y = 0;
let step = 1, dir = 0, turns = 0;
const dx = [1, 0, -1, 0];
const dy = [0, 1, 0, -1];
if (tx === 0 && ty === 0) {
  console.log(0);
} else {
  while (true) {
    const nx = x + dx[dir] * step;
    const ny = y + dy[dir] * step;
    const onSeg =
      tx >= Math.min(x, nx) && tx <= Math.max(x, nx) &&
      ty >= Math.min(y, ny) && ty <= Math.max(y, ny);
    if (onSeg) {
      console.log(turns);
      break;
    }
    x = nx;
    y = ny;
    dir = (dir + 1) & 3;
    turns++;
    if (dir % 2 === 0) step++;
  }
}
