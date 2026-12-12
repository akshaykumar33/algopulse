# Constant Palindrome Sum (Codeforces 1343D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1343D](https://codeforces.com/problemset/problem/1343/D)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, data structures, greedy, two pointers
- **Solution File:** `constantPalindromeSum.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Pairwise Cost Function:** Consider pair $(u, v) = (a_i, a_{n-1-i})$ with $mn = \min(u, v)$ and $mx = \max(u, v)$. For any target sum $x \in [2, 2k]$:
   - Cost is `0` when $x = u + v$.
   - Cost is `1` when $x \in [mn + 1, mx + k] \setminus \{u + v\}$ (by replacing one element with a value in $[1, k]$).
   - Cost is `2` otherwise (replace both elements).
2. **Difference Array Sweep:** Starting from baseline total cost $n$ (2 per pair), each pair subtracts $1$ on $[mn + 1, mx + k]$ and another $1$ at $u + v$. A prefix sweep over $x \in [2, 2k]$ finds the minimum total replacements.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n + k)$ per testcase | Two range updates per pair followed by a linear sweep over $[2, 2k]$. |
| **Space Complexity** | $O(n + k)$ | `Int32Array(2k + 3)` ($\sum k \le 2\cdot 10^5$). |

---

## 4. Edge Cases & Boundary Conditions
- **$k = 1$:** Only $x = 2$ is valid; all elements are already $1$, answer `0`.
- **$u + v$ inside $[mn + 1, mx + k]$:** Guaranteed since $1 \le mn \le mx \le k \implies mn + 1 \le u + v \le mx + k$.
