var getProbability = function(balls) {
    const k = balls.length;
    let total = 0;
    for (const b of balls) total += b;
    const half = total >> 1;
    const fact = new Float64Array(total + 1);
    fact[0] = 1;
    for (let i = 1; i <= total; i++) fact[i] = fact[i - 1] * i;
    let valid = 0;
    function dfs(idx, c1, c2, d1, d2, ways) {
        if (c1 > half || c2 > half) return;
        if (idx === k) {
            if (c1 === half && d1 === d2) valid += ways;
            return;
        }
        const b = balls[idx];
        for (let x = 0; x <= b; x++) {
            const y = b - x;
            const w = ways * (fact[b] / (fact[x] * fact[y]));
            dfs(idx + 1, c1 + x, c2 + y, d1 + (x > 0 ? 1 : 0), d2 + (y > 0 ? 1 : 0), w);
        }
    }
    dfs(0, 0, 0, 0, 0, 1);
    let totalWays = fact[total];
    for (const b of balls) totalWays /= fact[b];
    const comb = fact[total] / (fact[half] * fact[half]);
    return valid / comb;
};
