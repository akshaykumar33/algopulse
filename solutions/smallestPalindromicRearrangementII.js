var smallestPalindrome = function(s, k) {
    const n = s.length;
    const half = n >> 1;
    const cnt = new Int32Array(26);
    for (let i = 0; i < half; i++) cnt[s.charCodeAt(i) - 97]++;
    const mid = (n & 1) ? s[half] : '';
    const K = BigInt(k);
    function countPerms(rem) {
        let res = 1n;
        let placed = 0n;
        for (let c = 0; c < 26; c++) {
            const take = cnt[c];
            for (let i = 1; i <= take; i++) {
                placed++;
                res = (res * placed) / BigInt(i);
                if (res >= K) return K;
            }
        }
        return res;
    }
    let remK = K;
    if (countPerms(half) < remK) return '';
    let left = '';
    for (let pos = 0; pos < half; pos++) {
        for (let c = 0; c < 26; c++) {
            if (cnt[c] === 0) continue;
            cnt[c]--;
            const ways = countPerms(half - pos - 1);
            if (ways >= remK) {
                left += String.fromCharCode(97 + c);
                break;
            } else {
                remK -= ways;
                cnt[c]++;
            }
        }
    }
    return left + mid + left.split('').reverse().join('');
};
