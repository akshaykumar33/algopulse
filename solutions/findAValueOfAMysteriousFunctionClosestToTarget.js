var closestToTarget = function(arr, target) {
    let ans = arr[0] >= target ? arr[0] - target : target - arr[0];
    let cur = [arr[0]];
    for (let i = 1; i < arr.length; i++) {
        const x = arr[i];
        const next = [x];
        let diff = x >= target ? x - target : target - x;
        if (diff < ans) ans = diff;
        let last = x;
        for (let j = 0; j < cur.length; j++) {
            const nv = cur[j] & x;
            if (nv !== last) {
                next.push(nv);
                last = nv;
                diff = nv >= target ? nv - target : target - nv;
                if (diff < ans) ans = diff;
            }
        }
        cur = next;
    }
    return ans;
};
