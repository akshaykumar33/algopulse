var minCostGoodCaption = function(caption) {
    const n = caption.length;
    if (n < 3) return '';

    const INF = 1e9;
    const nxt = new Uint8Array(n * 26);
    let dp1 = new Int32Array(26);
    let dp2 = new Int32Array(26);
    let dp3 = new Int32Array(26);
    let ndp1 = new Int32Array(26);
    let ndp2 = new Int32Array(26);
    let ndp3 = new Int32Array(26);

    const lastCh = caption.charCodeAt(n - 1) - 97;
    for (let c = 0; c < 26; c++) {
        dp1[c] = INF;
        dp2[c] = INF;
        dp3[c] = Math.abs(lastCh - c);
    }

    for (let i = n - 2; i >= 0; i--) {
        const ch = caption.charCodeAt(i) - 97;
        let bestC = 0;
        let bestV = dp1[0];
        let secC = 1;
        let secV = dp1[1];
        if (secV < bestV) {
            bestC = 1;
            bestV = dp1[1];
            secC = 0;
            secV = dp1[0];
        }
        for (let d = 2; d < 26; d++) {
            const v = dp1[d];
            if (v < bestV) {
                secC = bestC;
                secV = bestV;
                bestC = d;
                bestV = v;
            } else if (v < secV) {
                secC = d;
                secV = v;
            }
        }

        const base = i * 26;
        for (let c = 0; c < 26; c++) {
            const cost = Math.abs(ch - c);
            ndp1[c] = dp2[c] >= INF ? INF : cost + dp2[c];
            ndp2[c] = dp3[c] >= INF ? INF : cost + dp3[c];

            const stayV = dp3[c];
            const swC = bestC !== c ? bestC : secC;
            const swV = bestC !== c ? bestV : secV;

            if (stayV < swV || (stayV === swV && c < swC)) {
                ndp3[c] = stayV >= INF ? INF : cost + stayV;
                nxt[base + c] = c;
            } else {
                ndp3[c] = swV >= INF ? INF : cost + swV;
                nxt[base + c] = swC;
            }
        }

        let tmp = dp1; dp1 = ndp1; ndp1 = tmp;
        tmp = dp2; dp2 = ndp2; ndp2 = tmp;
        tmp = dp3; dp3 = ndp3; ndp3 = tmp;
    }

    let c = 0;
    for (let d = 1; d < 26; d++) {
        if (dp1[d] < dp1[c]) c = d;
    }

    const res = new Array(n);
    let r = 1;
    for (let i = 0; i < n; i++) {
        res[i] = String.fromCharCode(97 + c);
        if (r === 1) r = 2;
        else if (r === 2) r = 3;
        else {
            const nc = nxt[i * 26 + c];
            if (nc === c) r = 3;
            else {
                c = nc;
                r = 1;
            }
        }
    }
    return res.join('');
};
