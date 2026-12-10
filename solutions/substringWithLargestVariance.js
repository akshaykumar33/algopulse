var largestVariance = function(s) {
    const pos = Array.from({ length: 26 }, () => []);
    for (let i = 0; i < s.length; i++) {
        pos[s.charCodeAt(i) - 97].push(i);
    }
    let ans = 0;
    for (let a = 0; a < 26; a++) {
        const pa = pos[a];
        if (pa.length - 1 <= ans) continue;
        for (let b = 0; b < 26; b++) {
            if (a === b || pos[b].length === 0) continue;
            const pb = pos[b];
            let i = 0;
            let j = 0;
            let diff = 0;
            let minAll = 0;
            let minValid = Infinity;
            while (i < pa.length || j < pb.length) {
                if (j === pb.length || (i < pa.length && pa[i] < pb[j])) {
                    diff++;
                    if (minValid !== Infinity && diff - minValid > ans) {
                        ans = diff - minValid;
                    }
                    i++;
                } else {
                    minValid = minAll;
                    diff--;
                    if (diff - minValid > ans) {
                        ans = diff - minValid;
                    }
                    if (diff < minAll) {
                        minAll = diff;
                    }
                    j++;
                }
            }
        }
    }
    return ans;
};
