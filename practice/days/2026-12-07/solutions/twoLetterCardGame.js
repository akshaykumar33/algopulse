var score = function(cards, x) {
    const xc = x.charCodeAt(0) - 97;
    const L = new Int32Array(10);
    const R = new Int32Array(10);
    let both = 0;
    let sumL = 0, maxL = 0;
    let sumR = 0, maxR = 0;
    for (let i = 0; i < cards.length; i++) {
        const a = cards[i].charCodeAt(0) - 97;
        const b = cards[i].charCodeAt(1) - 97;
        if (a === xc && b === xc) {
            both++;
        } else if (a === xc) {
            L[b]++;
            sumL++;
            if (L[b] > maxL) maxL = L[b];
        } else if (b === xc) {
            R[a]++;
            sumR++;
            if (R[a] > maxR) maxR = R[a];
        }
    }
    let ans = 0;
    for (let k = 0; k <= both; k++) {
        const sL = sumL + k;
        const mL = maxL > k ? maxL : k;
        const pL = Math.min(sL >> 1, sL - mL);
        const rK = both - k;
        const sR = sumR + rK;
        const mR = maxR > rK ? maxR : rK;
        const pR = Math.min(sR >> 1, sR - mR);
        if (pL + pR > ans) ans = pL + pR;
    }
    return ans;
};
