var candyDistribution = function(numAdults, numChildren) {
  let a = numAdults;
  let c = numChildren + 1;
  let t = 0;
  while (true) {
    let giveA = a < 4 ? a : 4;
    let giveC = c < 8 ? c : 8;
    let rem = 12 - giveA - giveC;
    if (rem > 0 && a > giveA) {
      const extra = a - giveA < rem ? a - giveA : rem;
      giveA += extra;
      rem -= extra;
    }
    if (rem > 0 && c > giveC) {
      const extra = c - giveC < rem ? c - giveC : rem;
      giveC += extra;
    }
    a -= giveA;
    c -= giveC;
    if (c === 0) return t;
    t += 5;
  }
};

module.exports = candyDistribution;
