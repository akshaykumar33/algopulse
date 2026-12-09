const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = +data[ptr++];
  const s = +data[ptr++];
  const buy = new Map();
  const sell = new Map();
  for (let i = 0; i < n; i++) {
    const d = data[ptr++];
    const p = +data[ptr++];
    const q = +data[ptr++];
    const map = d === 'B' ? buy : sell;
    map.set(p, (map.get(p) || 0) + q);
  }
  const sellList = Array.from(sell.entries()).sort((a, b) => a[0] - b[0]);
  const buyList = Array.from(buy.entries()).sort((a, b) => b[0] - a[0]);
  const topSell = sellList.slice(0, s).sort((a, b) => b[0] - a[0]);
  const topBuy = buyList.slice(0, s);
  const out = [];
  for (let i = 0; i < topSell.length; i++) {
    out.push('S ' + topSell[i][0] + ' ' + topSell[i][1]);
  }
  for (let i = 0; i < topBuy.length; i++) {
    out.push('B ' + topBuy[i][0] + ' ' + topBuy[i][1]);
  }
  console.log(out.join('\n'));
}

solve();
