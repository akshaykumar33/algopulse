var twoEditWords = function(queries, dictionary) {
    const ans = [];
    for (let i = 0; i < queries.length; i++) {
        const q = queries[i];
        let ok = false;
        for (let j = 0; j < dictionary.length; j++) {
            const d = dictionary[j];
            let diff = 0;
            for (let k = 0; k < q.length; k++) {
                if (q[k] !== d[k]) {
                    diff++;
                    if (diff > 2) break;
                }
            }
            if (diff <= 2) { ok = true; break; }
        }
        if (ok) ans.push(q);
    }
    return ans;
};
