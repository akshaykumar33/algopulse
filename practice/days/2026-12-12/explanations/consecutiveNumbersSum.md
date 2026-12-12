# Consecutive Numbers Sum (LeetCode LC-829)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-829](https://leetcode.com/problems/consecutive-numbers-sum/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `consecutiveNumbersSum.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Writing $n = a + (a+1) + \dots + (a+k-1) = k a + \frac{k(k-1)}{2}$ with $a \ge 1$ requires $\frac{k(k-1)}{2} < n$ and $(n - \frac{k(k-1)}{2}) \equiv 0 \pmod{k}$.
2. Iterate `k` starting from `1` while `k * (k - 1) / 2 < n` (at most $\sqrt{2n} \approx 45000$ iterations) and count valid `k`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(\sqrt{N})$ |
| **Space Complexity** | $O(1)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n = 1` runs `k = 1` only and returns `1`.
- Powers of 2 have only the trivial representation `k = 1`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/consecutiveNumbersSum.js
```