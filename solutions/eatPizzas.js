var maxWeight = function(pizzas) {
  pizzas.sort((a, b) => b - a);
  const n = pizzas.length;
  const days = n / 4;
  const odd = Math.ceil(days / 2);
  const even = Math.floor(days / 2);
  let ans = 0;
  for (let i = 0; i < odd; i++) {
    ans += pizzas[i];
  }
  let idx = odd;
  for (let i = 0; i < even; i++) {
    idx++;
    ans += pizzas[idx];
    idx++;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(maxWeight(JSON.parse(lines[i]))));
    }
  }
}

module.exports = maxWeight;
