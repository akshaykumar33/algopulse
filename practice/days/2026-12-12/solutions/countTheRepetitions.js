var getMaxRepetitions = function(s1, n1, s2, n2) {
    if (n1 === 0) return 0;
    const l1 = s1.length;
    const l2 = s2.length;
    const seenBlock = new Int32Array(l2).fill(-1);
    const seenCnt = new Int32Array(l2);
    let p2 = 0;
    let cnt2 = 0;
    let jumped = false;
    for (let b = 1; b <= n1; b++) {
        for (let i = 0; i < l1; i++) {
            if (s1[i] === s2[p2]) {
                p2++;
                if (p2 === l2) {
                    p2 = 0;
                    cnt2++;
                }
            }
        }
        if (!jumped) {
            if (seenBlock[p2] !== -1) {
                const cycleLen = b - seenBlock[p2];
                const cycleCnt = cnt2 - seenCnt[p2];
                const cycles = Math.floor((n1 - b) / cycleLen);
                cnt2 += cycles * cycleCnt;
                b += cycles * cycleLen;
                jumped = true;
            } else {
                seenBlock[p2] = b;
                seenCnt[p2] = cnt2;
            }
        }
    }
    return Math.floor(cnt2 / n2);
};
