var getLength = function(nums) {
    const n = nums.length;
    const map = new Map();
    const arr = new Int32Array(n);
    let m = 0;
    for (let i = 0; i < n; i++) {
        let id = map.get(nums[i]);
        if (id === undefined) {
            id = m++;
            map.set(nums[i], id);
        }
        arr[i] = id;
    }
    const cnt = new Int32Array(m);
    const fcnt = new Int32Array(n + 1);
    let ans = 1;
    for (let l = 0; l < n; l++) {
        let distinct = 0;
        let numFreqs = 0;
        let maxF = 0;
        for (let r = l; r < n; r++) {
            const v = arr[r];
            const old = cnt[v];
            if (old === 0) {
                distinct++;
            } else {
                fcnt[old]--;
                if (fcnt[old] === 0) numFreqs--;
            }
            const cur = old + 1;
            cnt[v] = cur;
            fcnt[cur]++;
            if (fcnt[cur] === 1) numFreqs++;
            if (cur > maxF) maxF = cur;
            const len = r - l + 1;
            if (len > ans) {
                if (distinct === 1 || (numFreqs === 2 && (maxF & 1) === 0 && fcnt[maxF >> 1] > 0)) {
                    ans = len;
                }
            }
        }
        for (let r = l; r < n; r++) {
            const v = arr[r];
            if (cnt[v] > 0) {
                fcnt[cnt[v]] = 0;
                cnt[v] = 0;
            }
        }
    }
    return ans;
};
