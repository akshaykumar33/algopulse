# Find the Largest Palindrome Divisible by K (LeetCode LC-3260)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-3260](https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `findTheLargestPalindromeDivisibleByK.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- An $n$-digit palindrome is uniquely defined by its first $m = \lceil n / 2 \rceil$ digits $d_0 \dots d_{m-1}$ ($d_0 \in [1, 9]$, $d_i \in [0, 9]$ for $i \ge 1$).
- Each digit $d_i$ contributes $d_i \cdot w_i \pmod k$ where $w_i = (10^{n-1-i} + 10^i) \bmod k$ (or $10^i \bmod k$ for the center digit when $n$ is odd).
- Run backward DP `dp[i][r]` indicating whether choosing $d_i \dots d_{m-1}$ can complete prefix remainder $r \pmod k$ to $0$. Trying $d$ from `9` down to `minD` records the largest valid digit `choice[i][r]`.
- Reconstruct greedily from $i = 0$ to $m - 1$ starting at $r = 0$, mirroring $d_i$ to positions $i$ and $n - 1 - i$.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \cdot k)$ | At most $10 \cdot k \cdot \lceil n/2 \rceil \le 4.5 \cdot 10^6$ transitions for $n \le 10^5, k \le 9$. |
| **Space Complexity** | $O(n \cdot k)$ | Flat `Uint8Array` and `Int8Array` tables of size $\le 4.5 \cdot 10^5$. |
| **Numeric Range** | $0 \dots k - 1$ | All modular arithmetic stays $< 90$. |

---

## 4. Edge Cases
- **$n = 1$:** Center digit only (`m = 1`), returns largest single digit divisible by $k$.
- **No leading zero:** Enforced by `minD = 1` at `i = 0`.
