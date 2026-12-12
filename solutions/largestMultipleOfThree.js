var largestMultipleOfThree = function(digits) {
    const cnt = new Int32Array(10);
    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
        const d = digits[i];
        cnt[d]++;
        sum += d;
    }
    const removeOne = (rem) => {
        for (let d = rem; d <= 9; d += 3) {
            if (cnt[d] > 0) {
                cnt[d]--;
                return true;
            }
        }
        return false;
    };
    const rem = sum % 3;
    if (rem === 1) {
        if (!removeOne(1)) {
            if (!removeOne(2) || !removeOne(2)) return '';
        }
    } else if (rem === 2) {
        if (!removeOne(2)) {
            if (!removeOne(1) || !removeOne(1)) return '';
        }
    }
    const res = [];
    for (let d = 9; d >= 0; d--) {
        const c = cnt[d];
        for (let k = 0; k < c; k++) res.push(d);
    }
    if (res.length === 0) return '';
    if (res[0] === 0) return '0';
    return res.join('');
};
