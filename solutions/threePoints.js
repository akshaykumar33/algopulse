'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

function onSeg(px, py, qx, qy, rx, ry) {
  if (px === qx) {
    if (rx !== px) return false;
    return py < qy ? (ry >= py && ry <= qy) : (ry >= qy && ry <= py);
  }
  if (py === qy) {
    if (ry !== py) return false;
    return px < qx ? (rx >= px && rx <= qx) : (rx >= qx && rx <= px);
  }
  return false;
}

function solve() {
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const ax = nextInt();
    const ay = nextInt();
    const bx = nextInt();
    const by = nextInt();
    const cx = nextInt();
    const cy = nextInt();
    const ok =
      onSeg(ax, ay, ax, cy, bx, by) ||
      onSeg(ax, cy, cx, cy, bx, by) ||
      onSeg(ax, ay, cx, ay, bx, by) ||
      onSeg(cx, ay, cx, cy, bx, by);
    out[tc] = ok ? 'YES' : 'NO';
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
