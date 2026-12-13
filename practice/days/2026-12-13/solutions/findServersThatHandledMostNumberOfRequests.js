var busiestServers = function(k, arrival, load) {
    const busyTime = [];
    const busyId = [];
    const pushBusy = (t, id) => {
        busyTime.push(t);
        busyId.push(id);
        let i = busyTime.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (busyTime[i] < busyTime[p]) {
                const tt = busyTime[i];
                busyTime[i] = busyTime[p];
                busyTime[p] = tt;
                const ti = busyId[i];
                busyId[i] = busyId[p];
                busyId[p] = ti;
                i = p;
            } else break;
        }
    };
    const popBusy = () => {
        const topId = busyId[0];
        const len = busyTime.length - 1;
        if (len > 0) {
            busyTime[0] = busyTime[len];
            busyId[0] = busyId[len];
            busyTime.pop();
            busyId.pop();
            let i = 0;
            while (true) {
                const l = (i << 1) + 1;
                if (l >= len) break;
                const r = l + 1;
                let best = i;
                if (busyTime[l] < busyTime[best]) best = l;
                if (r < len && busyTime[r] < busyTime[best]) best = r;
                if (best === i) break;
                const tt = busyTime[i];
                busyTime[i] = busyTime[best];
                busyTime[best] = tt;
                const ti = busyId[i];
                busyId[i] = busyId[best];
                busyId[best] = ti;
                i = best;
            }
        } else {
            busyTime.pop();
            busyId.pop();
        }
        return topId;
    };

    const avail = [];
    const pushAvail = (v) => {
        avail.push(v);
        let i = avail.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (avail[i] < avail[p]) {
                const t = avail[i];
                avail[i] = avail[p];
                avail[p] = t;
                i = p;
            } else break;
        }
    };
    const popAvail = () => {
        const top = avail[0];
        const last = avail.pop();
        if (avail.length > 0) {
            avail[0] = last;
            let i = 0;
            const len = avail.length;
            while (true) {
                const l = (i << 1) + 1;
                if (l >= len) break;
                const r = l + 1;
                let best = i;
                if (avail[l] < avail[best]) best = l;
                if (r < len && avail[r] < avail[best]) best = r;
                if (best === i) break;
                const t = avail[i];
                avail[i] = avail[best];
                avail[best] = t;
                i = best;
            }
        }
        return top;
    };

    for (let i = 0; i < k; i++) {
        avail.push(i);
    }

    const cnt = new Int32Array(k);
    const n = arrival.length;
    for (let i = 0; i < n; i++) {
        const arr = arrival[i];
        while (busyTime.length > 0 && busyTime[0] <= arr) {
            const s = popBusy();
            pushAvail(i + ((s - (i % k) + k) % k));
        }
        if (avail.length === 0) continue;
        while (avail[0] < i) {
            pushAvail(popAvail() + k);
        }
        const s = popAvail() % k;
        cnt[s]++;
        pushBusy(arr + load[i], s);
    }

    let maxCnt = 0;
    for (let i = 0; i < k; i++) {
        if (cnt[i] > maxCnt) maxCnt = cnt[i];
    }
    const res = [];
    for (let i = 0; i < k; i++) {
        if (cnt[i] === maxCnt) res.push(i);
    }
    return res;
};
