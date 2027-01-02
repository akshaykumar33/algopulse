var OrderedStream = function(n) {
    this.arr = new Array(n + 1);
    this.ptr = 1;
};

OrderedStream.prototype.insert = function(idKey, value) {
    this.arr[idKey] = value;
    const res = [];
    while (this.ptr < this.arr.length && this.arr[this.ptr] !== undefined) {
        res.push(this.arr[this.ptr]);
        this.ptr++;
    }
    return res;
};
