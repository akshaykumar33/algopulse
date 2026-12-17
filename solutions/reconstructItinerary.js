var findItinerary = function(tickets) {
    const adj = new Map();
    for (const [u, v] of tickets) {
        if (!adj.has(u)) adj.set(u, []);
        adj.get(u).push(v);
    }
    for (const list of adj.values()) {
        list.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
    }
    const res = [];
    function dfs(u) {
        const list = adj.get(u);
        while (list && list.length > 0) {
            dfs(list.pop());
        }
        res.push(u);
    }
    dfs('JFK');
    return res.reverse();
};
