var largestString = function(nums) {
    const BIG = 1 << 25;
    const out = new Array(nums.length);
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        const zCnt = Math.floor(x / BIG);
        const rem = x - zCnt * BIG;
        let s = zCnt > 0 ? 'z'.repeat(zCnt) : '';
        for (let b = 24; b >= 0; b--) {
            if ((rem >> b) & 1) s += String.fromCharCode(97 + b);
        }
        out[i] = s;
    }
    return out;
};
