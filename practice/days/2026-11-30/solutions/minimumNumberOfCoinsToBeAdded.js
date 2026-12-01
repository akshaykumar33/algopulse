var minimumAddedCoins = function(coins, target) {
  coins.sort((a, b) => a - b);
  let reach = 0;
  let added = 0;
  let i = 0;
  while (reach < target) {
    if (i < coins.length && coins[i] <= reach + 1) {
      reach += coins[i];
      i++;
    } else {
      reach += reach + 1;
      added++;
    }
  }
  return added;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(minimumAddedCoins(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = minimumAddedCoins;
