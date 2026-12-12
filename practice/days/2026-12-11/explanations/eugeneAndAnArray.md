# Eugene and an array (Codeforces 1333C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1333C](https://codeforces.com/problemset/problem/1333/C)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, data structures, implementation, two pointers
- **Solution File:** `eugeneAndAnArray.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Prefix Sum Characterization:** A subarray $a[l..r]$ ($1$-indexed) contains a zero-sum sub-subarray if and only if there exist $l - 1 \le x < y \le r$ with prefix sums $P[x] = P[y]$.
2. **Monotonic Left Boundary:** Scanning right endpoint $r$ from $1$ to $n$, maintain `last.get(pref)` (the latest prefix index $x < r$ having the same prefix sum) and `maxBad` (the maximum $x$ of any duplicate prefix sum seen up to $r$).
3. **Counting Good Subarrays:** For a fixed $r$, valid starting prefix indices $l - 1$ lie strictly in $[ \text{maxBad} + 1, r - 1 ]$, contributing $r - \text{maxBad} - 1$ good subarrays ending at $r$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ expected | Single scan with hash map `Map` lookup and update per element. |
| **Space Complexity** | $O(n)$ | Hash map stores at most $n + 1$ prefix sums. |

---

## 4. Edge Cases & Boundary Conditions
- **$a_i = 0$:** `P[r] === P[r-1]`, so `maxBad` advances to `r - 1` and `r` contributes `0` subarrays.
- **Sum / Answer bounds:** $|P[i]| \le 2\cdot 10^{14}$ and answer $\le 2\cdot 10^{10}$, both safely within plain JS `Number` ($2^{53} - 1 \approx 9\cdot 10^{15}$).
