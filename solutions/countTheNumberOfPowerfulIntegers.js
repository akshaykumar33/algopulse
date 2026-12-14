var numberOfPowerfulInt = function(start, finish, limit, s) {
    const m = s.length;
    const base = limit + 1;
    const pow = new Array(17);
    pow[0] = 1;
    for (let i = 1; i <= 16; i++) pow[i] = pow[i - 1] * base;

    const countUpTo = (x) => {
        if (x <= 0) return 0;
        const str = String(x);
        const len = str.length;
        if (len < m) return 0;
        const p = len - m;
        let res = 0;
        for (let i = 0; i < p; i++) {
            const d = str.charCodeAt(i) - 48;
            if (d > limit) {
                return res + pow[p - i];
            }
            res += d * pow[p - 1 - i];
        }
        if (str.slice(p) >= s) res += 1;
        return res;
    };

    return countUpTo(finish) - countUpTo(start - 1);
};
