var FrequencyTracker = function() {
    this.cnt = new Map();
    this.freqCnt = new Map();
};

FrequencyTracker.prototype.add = function(number) {
    const old = this.cnt.get(number) || 0;
    if (old > 0) {
        this.freqCnt.set(old, this.freqCnt.get(old) - 1);
    }
    const cur = old + 1;
    this.cnt.set(number, cur);
    this.freqCnt.set(cur, (this.freqCnt.get(cur) || 0) + 1);
};

FrequencyTracker.prototype.deleteOne = function(number) {
    const old = this.cnt.get(number) || 0;
    if (old === 0) return;
    this.freqCnt.set(old, this.freqCnt.get(old) - 1);
    const cur = old - 1;
    this.cnt.set(number, cur);
    if (cur > 0) {
        this.freqCnt.set(cur, (this.freqCnt.get(cur) || 0) + 1);
    }
};

FrequencyTracker.prototype.hasFrequency = function(frequency) {
    return (this.freqCnt.get(frequency) || 0) > 0;
};
