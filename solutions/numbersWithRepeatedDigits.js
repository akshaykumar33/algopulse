var numDupDigitsAtMostN = function(n) {
    const digits = String(n + 1).split('').map(Number);
    const len = digits.length;
    function perm(a, b) {
        let r = 1;
        for (let i = 0; i < b; i++) r *= a - i;
        return r;
    }
    let uniq = 0;
    for (let i = 1; i < len; i++) uniq += 9 * perm(9, i - 1);
    const seen = new Uint8Array(10);
    for (let i = 0; i < len; i++) {
        for (let d = i === 0 ? 1 : 0; d < digits[i]; d++) {
            if (!seen[d]) uniq += perm(9 - i, len - i - 1);
        }
        if (seen[digits[i]]) break;
        seen[digits[i]] = 1;
    }
    return n - uniq;
};
