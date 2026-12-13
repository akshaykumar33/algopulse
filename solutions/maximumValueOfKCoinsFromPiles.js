var maxValueOfCoins = function(piles, k) {
    const dp = new Float64Array(k + 1);
    let total = 0;
    for (let p = 0; p < piles.length; p++) {
        const pile = piles[p];
        const limit = pile.length < k ? pile.length : k;
        const pref = new Float64Array(limit + 1);
        for (let i = 0; i < limit; i++) {
            pref[i + 1] = pref[i] + pile[i];
        }
        total = total + limit < k ? total + limit : k;
        for (let j = total; j >= 1; j--) {
            const maxTake = j < limit ? j : limit;
            let best = dp[j];
            for (let x = 1; x <= maxTake; x++) {
                const cand = dp[j - x] + pref[x];
                if (cand > best) best = cand;
            }
            dp[j] = best;
        }
    }
    return dp[k];
};
