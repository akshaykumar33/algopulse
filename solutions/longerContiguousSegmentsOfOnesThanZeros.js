var checkZeroOnes = function(s) {
    let max0 = 0;
    let max1 = 0;
    let cur0 = 0;
    let cur1 = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '1') {
            cur1++;
            cur0 = 0;
            if (cur1 > max1) max1 = cur1;
        } else {
            cur0++;
            cur1 = 0;
            if (cur0 > max0) max0 = cur0;
        }
    }
    return max1 > max0;
};
