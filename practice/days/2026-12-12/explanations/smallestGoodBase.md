# Smallest Good Base (LeetCode LC-483)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-483](https://leetcode.com/problems/smallest-good-base/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `smallestGoodBase.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. A good base $k \ge 2$ with $m$ ones satisfies $n = 1 + k + k^2 + \dots + k^{m-1}$. Maximizing $m$ minimizes $k$.
2. Since $k \ge 2$ and $n \le 10^{18}$, $m$ is at most $\lfloor \log_2(n+1) \rfloor \le 60$. Iterating $m$ from $\text{maxM}$ down to $3$ and binary searching $k \in [2, n-1]$ using `BigInt` finds the first exact match.
3. If no $m \ge 3$ matches, $m = 2$ always succeeds with $k = n - 1$.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(\log^2 n)$ |
| **Space Complexity** | $O(1)$ |

---

## 4. Edge Cases & Boundary Conditions
- Minimum input `n = "3"` returns `"2"` (`11` in base 2).
- Large `n = "1000000000000000000"` exceeds JS safe integer (`2^53 - 1`), requiring `BigInt` arithmetic and early termination when partial geometric sum exceeds `N`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/smallestGoodBase.js
```