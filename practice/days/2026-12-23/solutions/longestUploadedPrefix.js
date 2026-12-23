var LUPrefix = function(n) {
    this.uploaded = new Uint8Array(n + 2);
    this.cur = 0;
};

LUPrefix.prototype.upload = function(video) {
    this.uploaded[video] = 1;
    while (this.uploaded[this.cur + 1] === 1) {
        this.cur++;
    }
};

LUPrefix.prototype.longest = function() {
    return this.cur;
};
