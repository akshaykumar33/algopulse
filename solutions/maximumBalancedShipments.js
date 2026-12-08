var maxBalancedShipments = function(weight) {
  let ans = 0;
  let mx = 0;
  for (let i = 0; i < weight.length; i++) {
    if (weight[i] < mx) {
      ans++;
      mx = 0;
    } else if (weight[i] > mx) {
      mx = weight[i];
    }
  }
  return ans;
};
