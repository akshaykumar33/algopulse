var findSecretWord = function(words, master) {
    const match = (a, b) => {
        let c = 0;
        for (let i = 0; i < 6; i++) {
            if (a.charCodeAt(i) === b.charCodeAt(i)) c++;
        }
        return c;
    };
    let cand = words.slice();
    const counts = new Int32Array(7);
    while (cand.length > 0) {
        let best = cand[0];
        let bestMax = cand.length + 1;
        for (let i = 0; i < cand.length; i++) {
            const w = cand[i];
            counts.fill(0);
            let mx = 0;
            for (let j = 0; j < cand.length; j++) {
                const m = match(w, cand[j]);
                counts[m]++;
                if (counts[m] > mx) mx = counts[m];
            }
            if (mx < bestMax) {
                bestMax = mx;
                best = w;
            }
        }
        const res = master.guess(best);
        if (res === 6) return;
        const nxt = [];
        for (let i = 0; i < cand.length; i++) {
            if (match(best, cand[i]) === res) {
                nxt.push(cand[i]);
            }
        }
        cand = nxt;
    }
};
