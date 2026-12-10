# Number of Ways (Codeforces 466C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [466C](https://codeforces.com/problemset/problem/466/C)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, brute force, data structures, dp, two pointers
- **Solution File:** `numberOfWays.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Divisibility Gate:** Let $S = \sum_{i=1}^n a_i$. If $n < 3$ or $S \bmod 3 \neq 0$, no valid 3-way equal-sum partition exists (`0`).
2. **Prefix Sum Counting:** With $target = S / 3$, a split at 0-based boundaries $0 \le i < j \le n - 2$ (parts $[0..i]$, $[i+1..j]$, $[j+1..n-1]$) is valid iff `pref[i] === target` and `pref[j] === 2 * target`.
3. **Order of Updates (`target = 0` safety):** Scanning $j$ from $0$ to $n - 2$, add `cnt1` (number of earlier indices $i < j$ with `pref[i] === target`) to `ans` whenever `pref[j] === 2 * target`, and **afterwards** increment `cnt1` if `pref[j] === target`. This prevents matching $i = j$ when $S = 0$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ | Two linear passes ($n \le 5 \cdot 10^5$). |
| **Space Complexity** | $O(n)$ | One `Int32Array(n)` storing the elements. |

---

## 4. Edge Cases & Boundary Conditions
- **All zeros ($S = 0$):** With $n$ zeros, every $0 \le i < j \le n - 2$ works, yielding $\binom{n-1}{2}$ ways.
- **Numeric range:** Max $|S| \le 5 \cdot 10^{14}$ and max answer $\le \binom{5 \cdot 10^5}{2} \approx 1.25 \cdot 10^{11}$; both stay strictly below $2^{53} - 1 \approx 9 \cdot 10^{15}$, so plain JS `Number` is exact.
- **Negative numbers:** Allowed ($|a_i| \le 10^9$); `S % 3 !== 0` handles negative remainders cleanly in JS.
