var BusBooking = function(n) {
  this.booked = new Uint8Array(n + 1);
  this.cost = Array.from({ length: n + 1 }, () => new Uint8Array(4));
  this.total = 0;
  this.cnt = 0;
};

BusBooking.prototype.toggle = function(seat) {
  const c = seat.charCodeAt(0) - 65;
  const r = parseInt(seat.slice(1), 10);
  const bit = 1 << c;
  if ((this.booked[r] & bit) !== 0) {
    this.booked[r] ^= bit;
    this.total -= this.cost[r][c];
    this.cost[r][c] = 0;
    this.cnt--;
  } else {
    let sc = 1;
    if (c === 0 && (this.booked[r] & 2) !== 0) sc = 3;
    if (c === 3 && (this.booked[r] & 4) !== 0) sc = 3;
    this.booked[r] |= bit;
    this.cost[r][c] = sc;
    this.total += sc;
    this.cnt++;
  }
};

BusBooking.prototype.getTotalTime = function() {
  return this.total;
};

BusBooking.prototype.getMinTime = function() {
  return this.cnt;
};
