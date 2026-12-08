var numberOfSubstrings = function(s) {
    const n = s.length;
    const zPos = [-1];
    for (let i = 0; i < n; i++) {
        if (s[i] === '0') zPos.push(i);
    }
    zPos.push(n);
    let ans = 0;
    let zi = 1;
    for (let l = 0; l < n; l++) {
        while (zPos[zi] < l) zi++;
        ans += zPos[zi] - l;
        for (let k = zi; k < zPos.length - 1; k++) {
            const z = k - zi + 1;
            const need = z * z;
            if (need + z > n - l) break;
            const segStart = zPos[k];
            const segEnd = zPos[k + 1] - 1;
            const minR = l + z + need - 1;
            const rLo = segStart > minR ? segStart : minR;
            if (rLo <= segEnd) ans += segEnd - rLo + 1;
        }
    }
    return ans;
};
