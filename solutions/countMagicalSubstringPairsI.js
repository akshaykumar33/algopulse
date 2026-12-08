var countMagicalPairs = function(s) {
    const n = s.length;
    const codes = new Uint8Array(n);
    for (let i = 0; i < n; i++) codes[i] = s.charCodeAt(i) - 97;
    const cntL = new Int32Array(27);
    let ans = 0;
    for (let j = 0; j < n - 1; j++) {
        cntL.fill(0);
        let mask = 0;
        let d = 0;
        for (let i = j; i >= 0; i--) {
            const bit = 1 << codes[i];
            if ((mask & bit) === 0) { mask |= bit; d++; }
            cntL[d]++;
        }
        mask = 0;
        d = 0;
        for (let k = j + 1; k < n; k++) {
            const bit = 1 << codes[k];
            if ((mask & bit) === 0) { mask |= bit; d++; }
            ans += cntL[d];
        }
    }
    return ans;
};
