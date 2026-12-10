var maxEnvelopes = function(envelopes) {
    const sorted = envelopes.slice().sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1]));
    const tails = [];
    for (let i = 0; i < sorted.length; i++) {
        const h = sorted[i][1];
        let lo = 0;
        let hi = tails.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (tails[mid] < h) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        tails[lo] = h;
    }
    return tails.length;
};
