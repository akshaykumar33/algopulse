var countGroups = function(position, speed, distance) {
    const n = position.length;
    const dist = BigInt(distance);
    const stIdx = [];
    const stNum = [];
    const stDen = [];
    let ans = 0;
    for (let i = n - 1; i >= 0; i--) {
        const p = BigInt(position[i]);
        const s = BigInt(speed[i]);
        let num = 0n;
        let den = 0n;
        while (stIdx.length > 0) {
            const top = stIdx.length - 1;
            const j = stIdx[top];
            const pj = BigInt(position[j]);
            const sj = BigInt(speed[j]);
            const g = pj - p - dist;
            if (g <= 0n) {
                num = 0n;
                den = 1n;
                break;
            }
            if (s <= sj) {
                if (stDen[top] === 0n) {
                    num = 0n;
                    den = 0n;
                    break;
                }
                stIdx.pop();
                stNum.pop();
                stDen.pop();
                continue;
            }
            const cNum = g;
            const cDen = s - sj;
            if (stDen[top] === 0n || cNum * stDen[top] <= stNum[top] * cDen) {
                num = cNum;
                den = cDen;
                break;
            }
            stIdx.pop();
            stNum.pop();
            stDen.pop();
        }
        if (den === 0n) ans++;
        stIdx.push(i);
        stNum.push(num);
        stDen.push(den);
    }
    return ans;
};
