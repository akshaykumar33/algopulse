var splitMessage = function(message, limit) {
    const n = message.length;
    const dig = (x) => (x < 10 ? 1 : x < 100 ? 2 : x < 1000 ? 3 : x < 10000 ? 4 : 5);
    let sumDig = 0;
    let bestB = -1;
    for (let b = 1; b <= n; b++) {
        const db = dig(b);
        sumDig += db;
        if (3 + 2 * db >= limit) break;
        const cap = b * (limit - 3 - db) - sumDig;
        if (cap >= n) {
            bestB = b;
            break;
        }
    }
    if (bestB === -1) return [];
    const res = [];
    let idx = 0;
    for (let a = 1; a <= bestB; a++) {
        const suf = '<' + a + '/' + bestB + '>';
        const take = limit - suf.length;
        res.push(message.slice(idx, idx + take) + suf);
        idx += take;
    }
    return res;
};
