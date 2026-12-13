# Minimum Number of Days to Eat N Oranges (LeetCode LC-1553)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1553](https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumNumberOfDaysToEatNOranges.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Eating 1 orange repeatedly is only ever optimal to adjust `n` down to the nearest multiple of `2` (at most `n % 2` steps) or `3` (at most `n % 3` steps) before dividing.
- Therefore `dp(x) = 1 + min((x % 2) + dp(floor(x / 2)), (x % 3) + dp(floor(x / 3)))` with base cases `dp(0) = 0, dp(1) = 1`.
- Every reachable subproblem has the form $\lfloor n / (2^a 3^b) \rfloor$, bounding total memoized states to $O((\log n)^2)$.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O((\log n)^2)$ | At most $\approx 31 \times 20$ distinct subproblems for $n \le 2 \cdot 10^9$. |
| **Space Complexity** | $O((\log n)^2)$ | Memoization `Map` plus recursion depth $\le \log_2 n \le 31$. |
| **Numeric Range** | $\le 2 \cdot 10^9$ | Safe within plain JS numbers. |

---

## 4. Edge Cases
- **`n = 1, 2, 3`:** Returns `1, 2, 2` accurately from the recurrence and base cases.
- **Max constraint `n = 2 * 10^9`:** Evaluates in sub-millisecond time via memoization.
