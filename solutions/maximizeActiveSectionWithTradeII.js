var maxActiveSectionsAfterTrade = function(s, queries) {
    const n = s.length;
    let baseOnes = 0;
    const zL = [];
    const zR = [];
    const zLen = [];

    let i = 0;
    while (i < n) {
        if (s[i] === '1') {
            baseOnes++;
            i++;
        } else {
            let j = i;
            while (j < n && s[j] === '0') j++;
            zL.push(i);
            zR.push(j - 1);
            zLen.push(j - i);
            i = j;
        }
    }

    const m = zL.length;
    if (m < 2) {
        return new Array(queries.length).fill(baseOnes);
    }

    const pLen = m - 1;
    const log = new Int32Array(pLen + 1);
    for (let k = 2; k <= pLen; k++) log[k] = log[k >> 1] + 1;
    const maxK = log[pLen] + 1;
    const st = new Array(maxK);
    st[0] = new Int32Array(pLen);
    for (let k = 0; k < pLen; k++) st[0][k] = zLen[k] + zLen[k + 1];
    for (let b = 1; b < maxK; b++) {
        const prev = st[b - 1];
        const cur = new Int32Array(pLen - (1 << b) + 1);
        const half = 1 << (b - 1);
        for (let k = 0; k < cur.length; k++) {
            const a = prev[k];
            const c = prev[k + half];
            cur[k] = a > c ? a : c;
        }
        st[b] = cur;
    }

    const rmq = (l, r) => {
        if (l > r) return 0;
        const b = log[r - l + 1];
        const x = st[b][l];
        const y = st[b][r - (1 << b) + 1];
        return x > y ? x : y;
    };

    const ans = new Array(queries.length);
    for (let q = 0; q < queries.length; q++) {
        const l = queries[q][0];
        const r = queries[q][1];

        let lo = 0, hi = m;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (zR[mid] < l) lo = mid + 1;
            else hi = mid;
        }
        const iL = lo;

        lo = 0;
        hi = m;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (zL[mid] <= r) lo = mid + 1;
            else hi = mid;
        }
        const iR = lo - 1;

        if (iR <= iL) {
            ans[q] = baseOnes;
            continue;
        }

        const lenL = Math.min(zR[iL], r) - Math.max(zL[iL], l) + 1;
        const lenR = Math.min(zR[iR], r) - Math.max(zL[iR], l) + 1;
        let gain;
        if (iR === iL + 1) {
            gain = lenL + lenR;
        } else {
            gain = Math.max(
                lenL + zLen[iL + 1],
                zLen[iR - 1] + lenR,
                rmq(iL + 1, iR - 2)
            );
        }
        ans[q] = baseOnes + gain;
    }
    return ans;
};
