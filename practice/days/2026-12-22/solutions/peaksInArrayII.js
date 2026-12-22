var countOfPeaks = function(nums, queries) {
    const n = nums.length;
    let size = 1;
    while (size < n) size <<= 1;

    const first = new Int32Array(size << 1);
    const last = new Int32Array(size << 1);
    const sum = new Float64Array(size << 1);
    first.fill(-1);
    last.fill(-1);

    function f(d) {
        return d >= 2 ? (d - 1) * d / 2 : 0;
    }

    function isPeak(i) {
        return i > 0 && i < n - 1 && nums[i] > nums[i - 1] && nums[i] > nums[i + 1];
    }

    function pull(p) {
        const l = p << 1;
        const r = l | 1;
        if (first[l] === -1) {
            first[p] = first[r];
            last[p] = last[r];
            sum[p] = sum[r];
        } else if (first[r] === -1) {
            first[p] = first[l];
            last[p] = last[l];
            sum[p] = sum[l];
        } else {
            first[p] = first[l];
            last[p] = last[r];
            sum[p] = sum[l] + sum[r] + f(first[r] - last[l]);
        }
    }

    for (let i = 1; i < n - 1; i++) {
        if (isPeak(i)) {
            first[size + i] = i;
            last[size + i] = i;
        }
    }
    for (let p = size - 1; p >= 1; p--) pull(p);

    function setPos(i) {
        if (i <= 0 || i >= n - 1) return;
        let p = size + i;
        if (isPeak(i)) {
            first[p] = i;
            last[p] = i;
        } else {
            first[p] = -1;
            last[p] = -1;
        }
        sum[p] = 0;
        for (p >>= 1; p >= 1; p >>= 1) pull(p);
    }

    function queryRange(ql, qr) {
        let l = ql + size;
        let r = qr + size;
        let lf = -1, ll = -1, ls = 0;
        let rf = -1, rl = -1, rs = 0;

        while (l <= r) {
            if (l & 1) {
                if (first[l] !== -1) {
                    if (lf === -1) {
                        lf = first[l];
                        ll = last[l];
                        ls = sum[l];
                    } else {
                        ls += sum[l] + f(first[l] - ll);
                        ll = last[l];
                    }
                }
                l++;
            }
            if ((r & 1) === 0) {
                if (first[r] !== -1) {
                    if (rf === -1) {
                        rf = first[r];
                        rl = last[r];
                        rs = sum[r];
                    } else {
                        rs = sum[r] + rs + f(rf - last[r]);
                        rf = first[r];
                    }
                }
                r--;
            }
            l >>= 1;
            r >>= 1;
        }

        if (lf === -1) return [rf, rl, rs];
        if (rf === -1) return [lf, ll, ls];
        return [lf, rl, ls + rs + f(rf - ll)];
    }

    const ans = [];
    for (let i = 0; i < queries.length; i++) {
        const q = queries[i];
        if (q[0] === 1) {
            const l = q[1];
            const r = q[2];
            if (r - l < 2) {
                ans.push(0);
                continue;
            }
            const res = queryRange(l + 1, r - 1);
            if (res[0] === -1) {
                ans.push(0);
            } else {
                const peakFree = res[2] + f(res[0] - l) + f(r - res[1]);
                ans.push(f(r - l) - peakFree);
            }
        } else {
            const idx = q[1];
            nums[idx] = q[2];
            setPos(idx - 1);
            setPos(idx);
            setPos(idx + 1);
        }
    }
    return ans;
};
