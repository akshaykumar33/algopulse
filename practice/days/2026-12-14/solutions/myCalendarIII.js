var MyCalendarThree = function() {
    this.times = [];
    this.deltas = [];
};

MyCalendarThree.prototype.book = function(startTime, endTime) {
    const add = (t, d) => {
        let lo = 0;
        let hi = this.times.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (this.times[mid] < t) lo = mid + 1;
            else hi = mid;
        }
        if (lo < this.times.length && this.times[lo] === t) {
            this.deltas[lo] += d;
        } else {
            this.times.splice(lo, 0, t);
            this.deltas.splice(lo, 0, d);
        }
    };
    add(startTime, 1);
    add(endTime, -1);
    let cur = 0;
    let best = 0;
    for (let i = 0; i < this.deltas.length; i++) {
        cur += this.deltas[i];
        if (cur > best) best = cur;
    }
    return best;
};
