# Preimage Size of Factorial Zeroes Function (LeetCode LC-793)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-793](https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/)
- **Difficulty:** Hard
- **Tags:** Binary Search, Number Theory
- **Solution File:** `preimageSizeOfFactorialZeroesFunction.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Trailing Zero Function:** $f(x) = \sum_{i \ge 1} \lfloor x / 5^i \rfloor$ is monotonically non-decreasing.
2. **Jump Invariant:** $f(x)$ stays constant across every block of 5 consecutive integers `[5m, 5m + 4]` and jumps by at least 1 at every multiple of 5. Therefore, the preimage size for any $k$ is strictly either `5` (if $k$ is in the image of $f$) or `0` (if $k$ is skipped).
3. **Binary Search:** Binary search `[0, 5(k + 1)]` for the smallest `x` with `f(x) >= k`, and return `5` if `f(x) === k`, else `0`.

```mermaid
flowchart TD
    A[Binary search lo in 0 .. 5*k+5 for min x with f x >= k] --> B{f lo == k?}
    B -- Yes --> C[Return 5]
    B -- No --> D[Return 0]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O((\log K)^2)$ | $O(\log K)$ binary search steps, each evaluating $f(x)$ in $O(\log_5 K)$ divisions. |
| **Space Complexity** | $O(1)$ | Constant scalar variables. |

---

## 4. Edge Cases & Boundary Conditions
- **32-bit shift hazard:** For $k = 10^9$, `hi = 5 * (k + 1) > 2^{31} - 1`, so `Math.floor((lo + hi) / 2)` and `Math.floor(x / 5)` are used instead of bitwise `>> 1` or `| 0`.
- **$k = 0$:** Returns `5` (`0!, 1!, 2!, 3!, 4!`).

---

## 5. Idiomatic Implementation
Reference: `solutions/preimageSizeOfFactorialZeroesFunction.js`
