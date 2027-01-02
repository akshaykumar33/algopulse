var totalMoney = function(n) {
    const w = Math.floor(n / 7);
    const r = n % 7;
    const full = w * 28 + (7 * w * (w - 1)) / 2;
    const rem = r * (w + 1) + (r * (r - 1)) / 2;
    return full + rem;
};
