var gcdSort = function(nums) {
    const n = nums.length;
    let maxVal = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxVal) maxVal = nums[i];
    }

    const spf = new Int32Array(maxVal + 1);
    for (let i = 2; i <= maxVal; i++) {
        if (spf[i] === 0) {
            spf[i] = i;
            if (i * i <= maxVal) {
                for (let j = i * i; j <= maxVal; j += i) {
                    if (spf[j] === 0) spf[j] = i;
                }
            }
        }
    }

    const parent = new Int32Array(maxVal + 1);
    for (let i = 0; i <= maxVal; i++) parent[i] = i;

    function find(x) {
        let r = x;
        while (parent[r] !== r) r = parent[r];
        while (parent[x] !== r) {
            const nxt = parent[x];
            parent[x] = r;
            x = nxt;
        }
        return r;
    }

    function union(a, b) {
        const ra = find(a);
        const rb = find(b);
        if (ra !== rb) parent[ra] = rb;
    }

    for (let i = 0; i < n; i++) {
        const x = nums[i];
        let tmp = x;
        while (tmp > 1) {
            const p = spf[tmp];
            union(x, p);
            while (tmp % p === 0) tmp = Math.floor(tmp / p);
        }
    }

    const sorted = nums.slice().sort((a, b) => a - b);
    for (let i = 0; i < n; i++) {
        if (find(nums[i]) !== find(sorted[i])) return false;
    }
    return true;
};
