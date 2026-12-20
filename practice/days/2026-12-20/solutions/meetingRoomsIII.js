var mostBooked = function(n, meetings) {
    meetings.sort((a, b) => a[0] - b[0]);
    const freeAt = new Float64Array(n);
    const cnt = new Int32Array(n);

    for (let i = 0; i < meetings.length; i++) {
        const start = meetings[i][0];
        const end = meetings[i][1];
        let found = -1;
        let minRoom = 0;
        for (let r = 0; r < n; r++) {
            if (freeAt[r] <= start) {
                found = r;
                break;
            }
            if (freeAt[r] < freeAt[minRoom]) {
                minRoom = r;
            }
        }
        if (found !== -1) {
            freeAt[found] = end;
            cnt[found]++;
        } else {
            freeAt[minRoom] += end - start;
            cnt[minRoom]++;
        }
    }

    let best = 0;
    for (let r = 1; r < n; r++) {
        if (cnt[r] > cnt[best]) best = r;
    }
    return best;
};
