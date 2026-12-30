var minCostToMoveChips = function(position) {
  let odd = 0;
  for (let i = 0; i < position.length; i++) {
    odd += position[i] & 1;
  }
  return Math.min(odd, position.length - odd);
};
