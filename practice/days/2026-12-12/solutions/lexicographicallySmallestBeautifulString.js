var smallestBeautifulString = function(s, k) {
    const n = s.length;
    const arr = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        arr[i] = s.charCodeAt(i) - 97;
    }
    for (let i = n - 1; i >= 0; i--) {
        for (let c = arr[i] + 1; c < k; c++) {
            if (i >= 1 && arr[i - 1] === c) continue;
            if (i >= 2 && arr[i - 2] === c) continue;
            arr[i] = c;
            for (let j = i + 1; j < n; j++) {
                for (let x = 0; x < k; x++) {
                    if (j >= 1 && arr[j - 1] === x) continue;
                    if (j >= 2 && arr[j - 2] === x) continue;
                    arr[j] = x;
                    break;
                }
            }
            const res = new Array(n);
            for (let j = 0; j < n; j++) res[j] = String.fromCharCode(arr[j] + 97);
            return res.join('');
        }
    }
    return '';
};
