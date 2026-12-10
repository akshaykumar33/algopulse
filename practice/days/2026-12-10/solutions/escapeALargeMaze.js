var isEscapePossible = function(blocked, source, target) {
    const B = blocked.length;
    if (B < 2) return true;
    const LIMIT = 1000000;
    const maxArea = (B * (B - 1)) >> 1;
    const blockedSet = new Set();
    for (let i = 0; i < B; i++) {
        blockedSet.add(blocked[i][0] * LIMIT + blocked[i][1]);
    }
    const targetKey = target[0] * LIMIT + target[1];
    const sourceKey = source[0] * LIMIT + source[1];
    const dirs = [-1, 0, 1, 0, -1];
    const check = (start, goalKey) => {
        const vis = new Set();
        const q = [start[0] * LIMIT + start[1]];
        vis.add(q[0]);
        let head = 0;
        while (head < q.length) {
            const cur = q[head++];
            const x = Math.floor(cur / LIMIT);
            const y = cur % LIMIT;
            for (let i = 0; i < 4; i++) {
                const nx = x + dirs[i];
                const ny = y + dirs[i + 1];
                if (nx < 0 || nx >= LIMIT || ny < 0 || ny >= LIMIT) continue;
                const key = nx * LIMIT + ny;
                if (key === goalKey) return 1;
                if (blockedSet.has(key) || vis.has(key)) continue;
                vis.add(key);
                q.push(key);
                if (vis.size > maxArea) return 2;
            }
        }
        return 0;
    };
    const res1 = check(source, targetKey);
    if (res1 === 1) return true;
    if (res1 === 0) return false;
    return check(target, sourceKey) !== 0;
};
