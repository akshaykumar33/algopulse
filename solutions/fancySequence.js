var Fancy = function() {
    this.mod = 1000000007n;
    this.vals = [];
    this.mul = 1n;
    this.invMul = 1n;
    this.add = 0n;
    this.inv = new Array(101);
    this.inv[1] = 1n;
    for (let i = 2; i <= 100; i++) {
        const bi = BigInt(i);
        const q = this.mod / bi;
        const r = Number(this.mod % bi);
        this.inv[i] = (this.mod - (q * this.inv[r]) % this.mod) % this.mod;
    }
};

Fancy.prototype.append = function(val) {
    const x = (BigInt(val) - this.add + this.mod) % this.mod;
    this.vals.push((x * this.invMul) % this.mod);
};

Fancy.prototype.addAll = function(inc) {
    this.add = (this.add + BigInt(inc)) % this.mod;
};

Fancy.prototype.multAll = function(m) {
    const bm = BigInt(m);
    this.mul = (this.mul * bm) % this.mod;
    this.invMul = (this.invMul * this.inv[m]) % this.mod;
    this.add = (this.add * bm) % this.mod;
};

Fancy.prototype.getIndex = function(idx) {
    if (idx >= this.vals.length) return -1;
    return Number((this.vals[idx] * this.mul + this.add) % this.mod);
};
