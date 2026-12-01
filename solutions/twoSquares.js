const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const x1 = readInt();
const y1 = readInt();
const x2 = readInt();
const y2 = readInt();
const x3 = readInt();
const y3 = readInt();
const x4 = readInt();
const y4 = readInt();

const sx1 = readInt();
const sy1 = readInt();
const sx2 = readInt();
const sy2 = readInt();
const sx3 = readInt();
const sy3 = readInt();
const sx4 = readInt();
const sy4 = readInt();

const minX1 = Math.min(x1, x2, x3, x4);
const maxX1 = Math.max(x1, x2, x3, x4);
const minY1 = Math.min(y1, y2, y3, y4);
const maxY1 = Math.max(y1, y2, y3, y4);

const points = [
  [sx1, sy1],
  [sx2, sy2],
  [sx3, sy3],
  [sx4, sy4]
];

const checkOverlap = () => {
  for (let i = minX1; i <= maxX1; ++i) {
    for (let j = minY1; j <= maxY1; ++j) {
      if (isInsideSquare1(i, j) && isInsideSquare2(i, j)) {
        return true;
      }
    }
  }
  return false;
};

const isInsideSquare1 = (x, y) => {
  return x >= minX1 && x <= maxX1 && y >= minY1 && y <= maxY1;
};

const isInsideSquare2 = (px, py) => {
  const p1 = [sx1, sy1];
  const p2 = [sx2, sy2];
  const p3 = [sx3, sy3];
  const p4 = [sx4, sy4];

  const crossProduct = (o, a, b) => {
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  };

  let d1 = crossProduct(p1, p2, [px, py]);
  let d2 = crossProduct(p2, p3, [px, py]);
  let d3 = crossProduct(p3, p4, [px, py]);
  let d4 = crossProduct(p4, p1, [px, py]);

  if (d1 === 0 && d2 === 0 && d3 === 0 && d4 === 0) {
    const minX2 = Math.min(sx1, sx2, sx3, sx4);
    const maxX2 = Math.max(sx1, sx2, sx3, sx4);
    const minY2 = Math.min(sy1, sy2, sy3, sy4);
    const maxY2 = Math.max(sy1, sy2, sy3, sy4);
    return px >= minX2 && px <= maxX2 && py >= minY2 && py <= maxY2;
  }

  return (d1 >= 0 && d2 >= 0 && d3 >= 0 && d4 >= 0) || (d1 <= 0 && d2 <= 0 && d3 <= 0 && d4 <= 0);
};

if (checkOverlap()) {
  console.log('YES');
} else {
  console.log('NO');
}
