# Cobb (Codeforces 1554B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1554B](https://codeforces.com/problemset/problem/1554/B)
- **Difficulty / Rating:** 1700
- **Tags:** bitmasks, brute force, greedy, math
- **Solution File:** `cobb.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Upper Bound on Bitwise OR:** Since $0 \le a_i \le n$, every pairwise OR satisfies $a_i \mid a_j < 2n$.
2. **Baseline Pair $(n-1, n)$:** Comparing any pair $(i, j)$ against $(n-1, n)$:
   $$f(n-1, n) \ge n(n-1) - k(2n - 1) > n(n - 1 - 2k)$$
3. **Search Window Pruning:** Any pair with $i \le n - 1 - 2k$ has $f(i, j) \le i \cdot n \le n(n - 1 - 2k) < f(n-1, n)$. Thus the optimal pair must satisfy $i \ge \max(1, n - 2k)$, restricting the search to at most $2k + 1 \le 201$ indices.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\min(n, k)^2)$ per testcase | Checking all pairs in $[\max(1, n - 2k), n]$ takes at most $201^2/2 \approx 2\cdot 10^4$ operations per testcase. |
| **Space Complexity** | $O(n)$ | `Int32Array(n)` per testcase ($\sum n \le 3\cdot 10^5$). |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 2$:** Window covers indices $1$ and $2$ directly.
- **Negative answers:** Initialized to `-1e18` (valid since $f(i, j) \ge -200n \ge -2\cdot 10^7$).
- **Product bounds:** $n(n-1) \le 10^{10} \ll 2^{53}-1$, safe in plain JS `Number`.
