var longestNiceSubstring = function(s) {
    function helper(l, r) {
        if (r - l + 1 < 2) return '';
        let lower = 0;
        let upper = 0;
        for (let i = l; i <= r; i++) {
            const c = s.charCodeAt(i);
            if (c >= 97) {
                lower |= 1 << (c - 97);
            } else {
                upper |= 1 << (c - 65);
            }
        }
        const both = lower & upper;
        if (lower === both && upper === both) {
            return s.slice(l, r + 1);
        }
        for (let i = l; i <= r; i++) {
            const c = s.charCodeAt(i);
            const bit = c >= 97 ? (1 << (c - 97)) : (1 << (c - 65));
            if ((both & bit) === 0) {
                const left = helper(l, i - 1);
                const right = helper(i + 1, r);
                return left.length >= right.length ? left : right;
            }
        }
        return '';
    }
    return helper(0, s.length - 1);
};
