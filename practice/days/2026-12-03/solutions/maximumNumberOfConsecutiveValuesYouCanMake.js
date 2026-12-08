var getMaximumConsecutive = function(coins) {
  coins.sort((a, b) => a - b);
  let reach = 0;
  for (let i = 0; i < coins.length; i++) {
    if (coins[i] > reach + 1) break;
    reach += coins[i];
  }
  return reach + 1;
};
