var minDays = function(n) {
    const memo = new Map();
    function dp(x) {
        if (x <= 1) return x;
        const cached = memo.get(x);
        if (cached !== undefined) return cached;
        const opt2 = (x % 2) + dp(Math.floor(x / 2));
        const opt3 = (x % 3) + dp(Math.floor(x / 3));
        const res = 1 + (opt2 < opt3 ? opt2 : opt3);
        memo.set(x, res);
        return res;
    }
    return dp(n);
};
