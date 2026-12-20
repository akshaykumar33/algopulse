var minOperations = function(target, arr) {
    const pos = new Map();
    for (let i = 0; i < target.length; i++) {
        pos.set(target[i], i);
    }

    const tails = [];
    for (let i = 0; i < arr.length; i++) {
        const idx = pos.get(arr[i]);
        if (idx === undefined) continue;
        let lo = 0;
        let hi = tails.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (tails[mid] < idx) lo = mid + 1;
            else hi = mid;
        }
        if (lo === tails.length) tails.push(idx);
        else tails[lo] = idx;
    }

    return target.length - tails.length;
};
