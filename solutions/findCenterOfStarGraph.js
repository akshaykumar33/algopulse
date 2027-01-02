var findCenter = function(edges) {
    const a = edges[0][0];
    const b = edges[0][1];
    return (a === edges[1][0] || a === edges[1][1]) ? a : b;
};
