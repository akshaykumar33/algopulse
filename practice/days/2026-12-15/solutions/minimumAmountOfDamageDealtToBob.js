var minDamage = function(power, damage, health) {
    const n = damage.length;
    const t = new Int32Array(n);
    const idx = new Int32Array(n);
    let remDmg = 0;
    for (let i = 0; i < n; i++) {
        t[i] = Math.ceil(health[i] / power);
        idx[i] = i;
        remDmg += damage[i];
    }
    idx.sort((a, b) => t[a] * damage[b] - t[b] * damage[a]);
    let ans = 0n;
    for (let i = 0; i < n; i++) {
        const id = idx[i];
        ans += BigInt(remDmg) * BigInt(t[id]);
        remDmg -= damage[id];
    }
    return Number(ans);
};
