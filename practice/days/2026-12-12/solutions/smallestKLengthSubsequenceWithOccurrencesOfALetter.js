var smallestSubsequence = function(s, k, letter, repetition) {
    const n = s.length;
    let remLetter = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === letter) remLetter++;
    }
    const st = [];
    let cnt = 0;
    for (let i = 0; i < n; i++) {
        const ch = s[i];
        while (
            st.length > 0 &&
            st[st.length - 1] > ch &&
            st.length - 1 + (n - i) >= k &&
            (st[st.length - 1] !== letter || cnt - 1 + remLetter >= repetition)
        ) {
            const top = st.pop();
            if (top === letter) cnt--;
        }
        if (st.length < k) {
            if (ch === letter) {
                st.push(ch);
                cnt++;
            } else if (k - st.length > repetition - cnt) {
                st.push(ch);
            }
        }
        if (ch === letter) remLetter--;
    }
    return st.join('');
};
