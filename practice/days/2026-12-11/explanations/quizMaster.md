# Quiz Master (Codeforces 1777C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1777C](https://codeforces.com/problemset/problem/1777/C)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, math, number theory, sortings, two pointers
- **Solution File:** `quizMaster.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Sorted Sliding Window:** Sort student smartnesses $a_0 \le a_1 \le \dots \le a_{n-1}$. Any optimal team can be taken as a contiguous window $[l, r]$ in the sorted array, minimizing $a_r - a_l$.
2. **Precomputed Sorted Divisors:** Precompute all divisors of integers up to $10^5$ in a flat CSR array in ascending order. When scanning divisors of $a_i$ for a testcase with $m$ topics, break immediately once $d > m$.
3. **Two Pointers Coverage:** Expand $r$ to cover topics $1 \dots m$; whenever `covered === m`, record $a_r - a_l$ and shrink $l$ while maintaining full coverage.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(A \log A + \sum n \log n + \sum n \cdot d_{\max})$ | Sieve divisor precomputation for $A = 10^5$, sorting, and two pointers ($d_{\max} \le 128$). |
| **Space Complexity** | $O(A \log A + n + m)$ | Flat divisor CSR table ($\approx 5\text{ MB}$) and per-test frequency array. |

---

## 4. Edge Cases & Boundary Conditions
- **$m = 1$:** Every $a_i$ is divisible by $1$, giving difference `0`.
- **Uncoverable topic:** `ans` stays `1e9`, outputting `-1`.
- **Duplicate smartness values:** Counted cleanly by `cnt[d]`; shrinking $l$ never drops coverage prematurely.
