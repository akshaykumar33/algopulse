var isPathCrossing = function(path) {
    let x = 0;
    let y = 0;
    const seen = new Set();
    seen.add(0);
    for (let i = 0; i < path.length; i++) {
        const ch = path[i];
        if (ch === 'N') y++;
        else if (ch === 'S') y--;
        else if (ch === 'E') x++;
        else x--;
        const key = x * 20005 + y;
        if (seen.has(key)) return true;
        seen.add(key);
    }
    return false;
};
