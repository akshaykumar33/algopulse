var edgeScore = function(edges) {
    const n = edges.length;
    const score = new Float64Array(n);
    for (let i = 0; i < n; i++) {
        score[edges[i]] += i;
    }
    let bestNode = 0;
    let bestScore = score[0];
    for (let i = 1; i < n; i++) {
        if (score[i] > bestScore) {
            bestScore = score[i];
            bestNode = i;
        }
    }
    return bestNode;
};
