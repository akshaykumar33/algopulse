var countPairs = function(nums, low, high) {
    const n = nums.length;
    const maxNodes = n * 16 + 5;
    const ch0 = new Int32Array(maxNodes).fill(-1);
    const ch1 = new Int32Array(maxNodes).fill(-1);
    const cnt = new Int32Array(maxNodes);
    let sz = 1;

    const query = (x, limit) => {
        let node = 0;
        let res = 0;
        for (let b = 15; b >= 0; b--) {
            if (node === -1) break;
            const xb = (x >> b) & 1;
            const lb = (limit >> b) & 1;
            if (lb === 1) {
                const sameChild = xb === 0 ? ch0[node] : ch1[node];
                if (sameChild !== -1) res += cnt[sameChild];
                node = xb === 0 ? ch1[node] : ch0[node];
            } else {
                node = xb === 0 ? ch0[node] : ch1[node];
            }
        }
        return res;
    };

    const insert = (x) => {
        let node = 0;
        cnt[0]++;
        for (let b = 15; b >= 0; b--) {
            const xb = (x >> b) & 1;
            if (xb === 0) {
                if (ch0[node] === -1) ch0[node] = sz++;
                node = ch0[node];
            } else {
                if (ch1[node] === -1) ch1[node] = sz++;
                node = ch1[node];
            }
            cnt[node]++;
        }
    };

    let ans = 0;
    for (let i = 0; i < n; i++) {
        const x = nums[i];
        ans += query(x, high + 1) - query(x, low);
        insert(x);
    }
    return ans;
};
